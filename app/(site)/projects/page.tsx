import ProjectsCatalogClient from "@/components/ProjectsCatalogClient";
import { getProjectCategories, getProjects } from "@/sanity/lib/queries";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolvedParams = await searchParams;
  const activeCategory = resolvedParams.category || "";
  const [projects, fetchedCategories] = await Promise.all([
    getProjects(activeCategory || undefined),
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
