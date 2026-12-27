// Test the full application against deterministic local API responses, not the live API.
// npm run verify -- --browser enables Playwright interaction tests.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import assert from "node:assert/strict";

const root = fileURLToPath(new URL("../", import.meta.url));
const apiPort = Number(process.env.FIXTURE_PORT ?? 3211);
const appPort = Number(process.env.TEST_PORT ?? 3212);
const api = `http://127.0.0.1:${apiPort}`;
const origin = `http://127.0.0.1:${appPort}`;
const env = {
  ...process.env,
  FIXTURE_PORT: String(apiPort),
  DUMMYJSON_BASE_URL: api,
  NEXT_PUBLIC_DUMMYJSON_BASE_URL: api,
  NEXT_TELEMETRY_DISABLED: "1",
};
const next = join(root, "node_modules/next/dist/bin/next");
const children = [];
function start(args, extra = {}) {
  const child = spawn(process.execPath, args, { cwd: root, env, stdio: "inherit", ...extra });
  children.push(child);
  return child;
}
async function run(args) {
  const child = start(args);
  await new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("exit", code => code === 0 ? resolve() : reject(new Error("Command failed: " + args.join(" "))));
  });
}
async function ready(url, child) {
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null) throw new Error("Process exited");
    try { if ((await fetch(url)).ok) return; } catch {}
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  throw new Error("Timed out waiting for " + url);
}
async function route(path, contains) {
  const response = await fetch(origin + path);
  const html = await response.text();
  for (const value of contains) assert.ok(html.includes(value), `${path}: expected ${value}`);
  console.log(`PASS ${path} (HTTP ${response.status})`);
}
async function fixtureMode(mode) {
  const response = await fetch(api + "/__mode?products=" + mode, { method: "POST" });
  assert.equal(response.status, 200);
}
try {
  const fixture = start([join(root, "testing/fixture-api.mjs")]);
  await ready(api + "/__health", fixture);
  await run([join(root, "testing/verify-lessons.mjs")]);
  await run([next, "build"]);
  const server = start([next, "start", "--hostname", "127.0.0.1", "--port", String(appPort)]);
  await ready(origin, server);

  // Check actual server-rendered markup on lesson routes.
  await route("/", ["My Next.js Learning Journey", "My Learning Goals"]);
  await route("/about", ["About Me", "University of Ruhuna"]);
  await route("/projects", ["Wild Rice Identification"]);
  await route("/contact", ["Contact Me"]);
  await route("/services", ["DevOps Consulting"]);
  await route("/dashboard", ["Dashboard Overview", "Total Projects: 5"]);
  await route("/dashboard/profile", ["Profile"]);
  await route("/dashboard/settings", ["Account Settings", "Overview"]);
  await route("/admin", ["Admin Overview", "Total Users: 120"]);
  await route("/admin/users", ["Pawan", "Admin Dashboard"]);
  await route("/admin/reports", ["Annual Report", "Admin Dashboard"]);
  await route("/products", ["Laptop", "/products/1"]);
  await route("/products/2", ["Keyboard", "8,500"]);
  await route("/products/99", ["Product Not Found!"]);
  await route("/blog/technology/nextjs-introduction", ["technology", "nextjs-introduction"]);
  await route("/students", ["Pawan", "/students/1"]);
  await route("/students/2", ["Kamal", "Software Engineering", "Back to Students"]);
  await route("/students/99", ["Student Not Found!"]);
  await route("/login", ["Navigation demo only"]);
  await route("/server-demo", ["Hello from the Server!"]);
  await route("/client-demo", ["Client Component", "Increase"]);
  await route("/shop", ["Laptop", "150,000", "Quantity Selector"]);
  await route("/hotel", ["Deluxe Room", "12,000", "Booking Calculator"]);
  await route("/api-products", ["Demo Laptop", "Sample test laptop"]);
  await route("/client-products", ["Loading Products..."]);
  await route("/users", ["User Management", "Emily", "/users/1"]);
  await route("/users/1", ["User Details", "emily@example.com", "555-0101"]);
  // Streaming not-found can use HTTP 200 or 404; verify the not-found UI instead.
  await route("/users/999", ["User Not Found!"]);
  // The client-rendered error boundary is verified in a real browser below.

  if (process.argv.includes("--browser")) {
    const { chromium } = await import("playwright");
    const browser = await chromium.launch({
      executablePath: process.env.BROWSER_EXECUTABLE || undefined,
      args: ["--no-sandbox"],
    });
    try {
      const page = await browser.newPage();
      await page.goto(origin + "/hotel");
      await page.getByRole("button", { name: "Increase nights" }).click();
      await page.getByText("Total: LKR 24,000").waitFor();
      await page.getByRole("button", { name: "Decrease nights" }).click();
      assert.ok(await page.getByRole("button", { name: "Decrease nights" }).isDisabled());
      console.log("PASS browser: hotel quantity and minimum");
      await page.goto(origin + "/shop");
      await page.getByRole("button", { name: "Increase quantity" }).click();
      await page.getByText("Total: LKR 300,000").waitFor();
      console.log("PASS browser: product quantity");
      await page.goto(origin + "/client-demo");
      await page.getByRole("button", { name: "Increase" }).click();
      await page.getByText("Count: 1", { exact: true }).waitFor();
      console.log("PASS browser: client counter");
      await page.goto(origin + "/students");
      await page.getByRole("link", { name: "View Details" }).first().click();
      await page.waitForURL("**/students/1");
      await page.getByText("Name: Pawan").waitFor();
      assert.match(await page.getByRole("link", { name: "Students", exact: true }).getAttribute("class") ?? "", /font-bold/);
      await page.getByRole("link", { name: "Back to Students" }).click();
      await page.waitForURL("**/students");
      await page.getByRole("button", { name: "Go to Dashboard" }).click();
      await page.waitForURL("**/dashboard");
      console.log("PASS browser: dynamic links, active link and useRouter");
      await page.goto(origin + "/login");
      await page.getByLabel("Username").fill("admin");
      await page.getByLabel("Password").fill("wrong");
      await page.getByRole("button", { name: "Login" }).click();
      await page.getByRole("alert").waitFor();
      await page.getByLabel("Password").fill("1234");
      await page.getByRole("button", { name: "Login" }).click();
      await page.waitForURL("**/dashboard");
      console.log("PASS browser: demo login error and redirect");
      await page.goto(origin + "/client-products");
      await page.getByRole("heading", { name: "Demo Keyboard" }).waitFor();
      console.log("PASS browser: client-side API success");
      await fixtureMode("fail");
      await page.goto(origin + "/client-products");
      await page.getByRole("alert").filter({ hasText: "Unable to load products." }).waitFor();
      console.log("PASS browser: client-side API failure");
      await page.goto(origin + "/api-products");
      await page.getByRole("heading", { name: "Something went wrong!" }).waitFor();
      await fixtureMode("ok");
      await page.getByRole("button", { name: "Try Again" }).click();
      await page.getByRole("heading", { name: "Demo Laptop" }).waitFor();
      console.log("PASS browser: server error retry");
      await page.goto(origin + "/users");
      await page.getByRole("link", { name: "View Details" }).first().click();
      await page.waitForURL("**/users/1");
      await page.getByRole("heading", { name: "User Details" }).waitFor();
      console.log("PASS browser: API user detail navigation");
    } finally {
      await browser.close();
    }
  }
  console.log("All requested Phase 05 checks passed.");
} finally {
  for (const child of children.reverse()) if (child.exitCode === null) child.kill("SIGTERM");
}
