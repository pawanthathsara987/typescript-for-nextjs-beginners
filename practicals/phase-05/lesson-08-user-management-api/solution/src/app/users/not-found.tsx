import Link from "next/link";

export default function NotFound() {
  return <main><h1>User Not Found!</h1><Link href="/users">Back to Users</Link></main>;
}
