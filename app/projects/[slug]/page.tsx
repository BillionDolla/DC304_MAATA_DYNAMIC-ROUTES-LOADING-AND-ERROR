import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Demo delay so the loading screen is visible during navigation.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("The project could not be loaded.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <article className="project-detail">
        <p className="eyebrow">Featured project</p>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
        <Link className="back-link" href="/projects">
          ← Back to projects
        </Link>
      </article>
    </main>
  );
}
