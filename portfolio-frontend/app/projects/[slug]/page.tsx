import { notFound } from "next/navigation";
import { getApiUrl } from "@/lib/api";
import type { Project } from "@/lib/types";
import ProjectDetailClient from "@/components/ProjectDetailClient";

async function getProjectDetail(slug: string): Promise<Project | null> {
  const apiUrl = getApiUrl();
  try {
    const res = await fetch(`${apiUrl}/api/projects/${slug}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error("Failed to fetch project");
    }
    return (await res.json()) as Project;
  } catch (error) {
    console.error("Error fetching project detail:", error);
    return null;
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const project = await getProjectDetail(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
