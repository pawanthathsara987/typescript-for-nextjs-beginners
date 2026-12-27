"use client";
type Props = { error: unknown; reset: () => void; retry?: () => void };
export default function ErrorPage({ reset, retry }: Props) {
  // TODO: Render a friendly error message and a Try Again button.
  return <button onClick={() => (retry ?? reset)()}>Try Again</button>;
}
