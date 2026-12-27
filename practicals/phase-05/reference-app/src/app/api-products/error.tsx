"use client";

// Next.js 16.3+ supplies retry(); reset() is the earlier-compatible fallback.
type ErrorProps = { error: unknown; reset: () => void; retry?: () => void };

export default function ErrorPage({ reset, retry }: ErrorProps) {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold text-red-600">Something went wrong!</h1>
      <p>Unable to load products.</p>
      <button onClick={() => (retry ?? reset)()} className="bg-blue-600 text-white p-2 rounded mt-4">Try Again</button>
    </main>
  );
}
