import Image from "next/image";
import type { Project } from "@/app/src/data/projects";
import ProjectArt from "./ProjectArt";

export default function ProjectVisual({
  project, sizes, eager = false,
}: { project: Project; sizes: string; eager?: boolean }) {
  if (!project.image) return <ProjectArt slug={project.slug} color={project.color} />;
  return (
    <Image
      src={project.image.src}
      alt={`${project.title} dashboard`}
      width={project.image.width}
      height={project.image.height}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="h-full w-full object-cover object-top"
    />
  );
}
