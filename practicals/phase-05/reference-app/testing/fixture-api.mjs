import http from "node:http";

const products = [
  { id: 1, title: "Demo Laptop", price: 999, description: "Sample test laptop" },
  { id: 2, title: "Demo Keyboard", price: 49, description: "Sample test keyboard" },
  { id: 3, title: "Demo Mouse", price: 25, description: "Sample test mouse" },
];
const users = [
  { id: 1, firstName: "Emily", lastName: "Johnson", email: "emily@example.com", age: 28, phone: "555-0101" },
  { id: 2, firstName: "Michael", lastName: "Williams", email: "michael@example.com", age: 35, phone: "555-0102" },
  { id: 3, firstName: "Sophia", lastName: "Brown", email: "sophia@example.com", age: 24, phone: "555-0103" },
];
let failProducts = false;
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  function send(status, data) {
    res.writeHead(status, {
      "content-type": "application/json",
      "access-control-allow-origin": "*",
      "cache-control": "no-store",
    });
    res.end(JSON.stringify(data));
  }
  if (url.pathname === "/__health") return send(200, { ok: true });
  // Test-only control endpoint; server listens on loopback.
  if (url.pathname === "/__mode" && req.method === "POST") {
    failProducts = url.searchParams.get("products") === "fail";
    return send(200, { failProducts });
  }
  if (url.pathname === "/products") {
    if (failProducts) return send(503, { message: "Fixture error" });
    // Short delay makes the loading UI observable during browser tests.
    return setTimeout(() => send(200, { products, total: products.length, skip: 0, limit: 3 }), 400);
  }
  if (url.pathname === "/users") return send(200, { users, total: users.length, skip: 0, limit: 3 });
  const match = url.pathname.match(/^\/users\/(\d+)$/);
  if (match) {
    const user = users.find(u => u.id === Number(match[1]));
    return user ? send(200, user) : send(404, { message: "User not found" });
  }
  send(404, { message: "Not found" });
});
server.listen(Number(process.env.FIXTURE_PORT ?? 3211), "127.0.0.1", () => {
  console.log("Fixture server ready", server.address());
});
