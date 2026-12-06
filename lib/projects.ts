export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "maata-lab1-checkpoint",
    name: "Maata Lab 1 Checkpoint",
    description:
      "A personal website built for my first Next.js lab, with pages for my work and projects.",
  },
  {
    slug: "campus-study-planner",
    name: "Campus Study Planner",
    description:
      "A simple planner concept for organizing class schedules, assignments, and study sessions.",
  },
  {
    slug: "budget-buddy",
    name: "Budget Buddy",
    description:
      "A lightweight budgeting app concept for tracking everyday spending and savings goals.",
  },
];
