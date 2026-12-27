"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // DEMO ONLY: this is not authentication and does not protect any route.
    if (username === "admin" && password === "1234") {
      router.replace("/dashboard");
    } else {
      setError("Invalid username or password!");
    }
  }

  return (
    <main className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <p className="mb-4">Navigation demo only: admin / 1234 (not real authentication).</p>
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <label>Username
          <input className="block border rounded p-2 w-full" value={username} onChange={e => setUsername(e.target.value)} required />
        </label>
        <label>Password
          <input className="block border rounded p-2 w-full" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </label>
        {error && <p role="alert" className="text-red-600">{error}</p>}
        <button type="submit" className="bg-blue-600 text-white p-2 rounded">Login</button>
      </form>
    </main>
  );
}
