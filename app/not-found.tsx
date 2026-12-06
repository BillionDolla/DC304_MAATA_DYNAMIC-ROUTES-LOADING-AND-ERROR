import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Project not found</h1>
      <p>We couldn&apos;t find that project.</p>
      <Link href="/">Go back home</Link>
    </main>
  );
}
