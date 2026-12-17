import { notFound } from "next/navigation";
import ProjectDetails from "@/components/projects/ProjectDetails";
import JsonLd from "@/components/ui/JsonLd";
import { projects, getProject, getRelatedProjects } from "@/data/projects";
import { buildMetadata } from "@/lib/metadata";
import { projectSchema } from "@/lib/structuredData";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({ title: project.title, description: project.description, path: `/projects/${project.id}` });
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <ProjectDetails
          project={project}
          relatedProjects={getRelatedProjects(project)}
      />
    </>
  );
}
