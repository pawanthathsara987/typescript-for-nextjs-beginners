"use client";
import { useState } from "react";

export default function ClientDemoPage() {
  const [count, setCount] = useState(0);
  return (
    <main className="space-y-3">
      <h1>Client Component</h1>
      <p>Count: {count}</p>
      <button className="bg-blue-600 text-white p-2 rounded" onClick={() => setCount(previous => previous + 1)}>Increase</button>
    </main>
  );
}
