import { getApiUrl } from "@/lib/api";
import type { Project, ProjectCategory } from "@/lib/types";
import ProjectsCatalogClient from "@/components/ProjectsCatalogClient";

async function getProjects(category?: string): Promise<Project[]> {
  const apiUrl = getApiUrl();
  try {
    const url = category
      ? `${apiUrl}/api/projects?category=${encodeURIComponent(category)}`
      : `${apiUrl}/api/projects`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) {
      throw new Error("Failed to fetch projects");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

async function getProjectCategories(): Promise<ProjectCategory[]> {
  const apiUrl = getApiUrl();
  try {
    const res = await fetch(`${apiUrl}/api/project-categories`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      throw new Error("Failed to fetch project categories");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching project categories:", error);
    return [];
  }
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolvedParams = await searchParams;
  const activeCategory = resolvedParams.category || "";
  const [projects, fetchedCategories] = await Promise.all([
    getProjects(activeCategory),
    getProjectCategories(),
  ]);

  return (
    <ProjectsCatalogClient
      projects={projects}
      fetchedCategories={fetchedCategories}
      activeCategory={activeCategory}
    />
  );
}
