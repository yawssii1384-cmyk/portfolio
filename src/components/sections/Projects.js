import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectFilter from "@/components/projects/ProjectFilter";
import { projects, projectCategories } from "@/data/projects";

export default function Projects() {
  // Hide filter tabs for categories that have no projects yet.
  const categories = projectCategories.filter((c) => c.id === "all" || projects.some((p) => p.category === c.id));
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading id="projects-title" title="Projects" intro="Selected work across frontend, full-stack and WordPress development." />
        <ProjectFilter projects={projects} categories={categories} />
      </Container>
    </section>
  );
}
