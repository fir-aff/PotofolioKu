import { sanityFetch } from "./client";
import type {
  Achievement,
  Experience,
  ProfileSetting,
  Project,
  ProjectCategory,
  Skill,
} from "@/lib/types";

const PROFILE_QUERY = `*[_type == "profileSetting"][0]{
  "id": _id,
  full_name,
  brand_name,
  role_title,
  role_title_en,
  hero_headline,
  hero_headline_en,
  hero_description,
  hero_description_en,
  "is_open_to_work": coalesce(is_open_to_work, true),
  "open_to_work_text": coalesce(open_to_work_text, "Open to Work"),
  open_to_work_text_en,
  "specializations": coalesce(specializations, []),
  "avatar_url": avatar.asset->url,
  "cv_url": cv_file.asset->url,
  github_url,
  linkedin_url,
  email
}`;

const PROJECTS_QUERY = `*[_type == "project"] | order(is_featured desc, _createdAt desc){
  "id": _id,
  title,
  title_en,
  "slug": slug.current,
  "category": coalesce(category->name, "Project"),
  short_description,
  short_description_en,
  content,
  content_en,
  "image_url": image.asset->url,
  github_url,
  live_url,
  "is_featured": coalesce(is_featured, false)
}`;

const PROJECTS_BY_CATEGORY_QUERY = `*[_type == "project" && category->name == $category] | order(is_featured desc, _createdAt desc){
  "id": _id,
  title,
  title_en,
  "slug": slug.current,
  "category": coalesce(category->name, "Project"),
  short_description,
  short_description_en,
  content,
  content_en,
  "image_url": image.asset->url,
  github_url,
  live_url,
  "is_featured": coalesce(is_featured, false)
}`;

const PROJECT_BY_SLUG_QUERY = `*[_type == "project" && slug.current == $slug][0]{
  "id": _id,
  title,
  title_en,
  "slug": slug.current,
  "category": coalesce(category->name, "Project"),
  short_description,
  short_description_en,
  content,
  content_en,
  "image_url": image.asset->url,
  github_url,
  live_url,
  "is_featured": coalesce(is_featured, false)
}`;

const PROJECT_CATEGORIES_QUERY = `*[_type == "projectCategory"] | order(name asc){
  "id": _id,
  name,
  "slug": slug.current
}`;

const SKILLS_QUERY = `*[_type == "skill"] | order(_createdAt asc){
  "id": _id,
  name,
  category,
  icon_svg,
  "icon_file": icon_file.asset->url
}`;

const EXPERIENCES_QUERY = `*[_type == "experience"] | order(start_date desc){
  "id": _id,
  title_role,
  title_role_en,
  company_organization,
  start_date,
  end_date,
  description,
  description_en,
  "type": coalesce(type->name, "Experience"),
  "type_color": type->color
}`;

const ACHIEVEMENTS_QUERY = `*[_type == "achievement"] | order(date_received desc){
  "id": _id,
  title,
  title_en,
  issuer,
  issuer_en,
  date_received,
  "certificate_file": certificate_file.asset->url,
  credential_url
}`;

export async function getProfileSetting(): Promise<ProfileSetting | null> {
  return sanityFetch<ProfileSetting>({
    query: PROFILE_QUERY,
    revalidate: 60,
    tags: ["profileSetting"],
  });
}

export async function getProjects(category?: string): Promise<Project[]> {
  if (category) {
    const data = await sanityFetch<Project[]>({
      query: PROJECTS_BY_CATEGORY_QUERY,
      params: { category },
      revalidate: 60,
      tags: ["project"],
    });
    return data ?? [];
  }

  const data = await sanityFetch<Project[]>({
    query: PROJECTS_QUERY,
    revalidate: 60,
    tags: ["project"],
  });
  return data ?? [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return sanityFetch<Project>({
    query: PROJECT_BY_SLUG_QUERY,
    params: { slug },
    revalidate: 60,
    tags: ["project"],
  });
}

export async function getProjectCategories(): Promise<ProjectCategory[]> {
  const data = await sanityFetch<ProjectCategory[]>({
    query: PROJECT_CATEGORIES_QUERY,
    revalidate: 60,
    tags: ["projectCategory"],
  });
  return data ?? [];
}

export async function getSkills(): Promise<Skill[]> {
  const data = await sanityFetch<Skill[]>({
    query: SKILLS_QUERY,
    revalidate: 60,
    tags: ["skill"],
  });
  return data ?? [];
}

export async function getExperiences(): Promise<Experience[]> {
  const data = await sanityFetch<Experience[]>({
    query: EXPERIENCES_QUERY,
    revalidate: 60,
    tags: ["experience"],
  });
  return data ?? [];
}

export async function getAchievements(): Promise<Achievement[]> {
  const data = await sanityFetch<Achievement[]>({
    query: ACHIEVEMENTS_QUERY,
    revalidate: 60,
    tags: ["achievement"],
  });
  return data ?? [];
}
