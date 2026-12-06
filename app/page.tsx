
import Link from "next/link";

export default function Home() {
  return (
    <main className="home-page">
      <p className="eyebrow">BSIT-3 · Section 1</p>
      <h1>Hello, I&apos;m Bill Clipford Maata.</h1>
      <p>Welcome to my first Next.js app. I&apos;m learning web development and building projects along the way.</p>
      <div className="home-actions">
        <Link className="button-link" href="/projects">
          Explore my projects
        </Link>
        <Link className="button-link button-link-secondary" href="/about">
          A little about me
        </Link>
      </div>
    </main>
  );
}
