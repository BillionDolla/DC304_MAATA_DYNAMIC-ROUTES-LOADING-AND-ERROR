
import Link from "next/link";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <main>
      <p className="eyebrow">Things I&apos;ve been working on</p>
      <h1>Projects</h1>
      <p>Here are a few projects and ideas I&apos;m proud to share.</p>
      <ul className="project-grid">
        {projects.map((project) => (
          <li className="project-card" key={project.slug}>
            <Link className="project-link" href={`/projects/${project.slug}`}>
              {project.name}
            </Link>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
