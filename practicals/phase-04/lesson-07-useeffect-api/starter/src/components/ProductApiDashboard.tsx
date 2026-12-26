import { useEffect, useState } from "react";
type Product = { id: number; title: string; price: number; thumbnail: string };
type ApiResponse = { products: Product[] };

export default function ProductApiDashboard() {
  // TODO: products, loading, error, search states.
  // TODO: fetch in useEffect with response.ok check and error handling.
  // TODO: render loading/error/data and filter by title.
  return <main>TODO: API Product Dashboard</main>;
}
