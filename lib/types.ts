import type { PortableTextBlock } from "@portabletext/types";

export interface ProfileSetting {
  id: string | number;
  full_name: string;
  brand_name: string | null;
  role_title: string;
  role_title_en?: string | null;
  hero_headline: string;
  hero_headline_en?: string | null;
  hero_description: string;
  hero_description_en?: string | null;
  is_open_to_work: boolean;
  open_to_work_text: string;
  open_to_work_text_en?: string | null;
  specializations: string[];
  avatar_url: string | null;
  cv_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  email: string | null;
}

export interface Project {
  id: string | number;
  title: string;
  title_en?: string | null;
  slug: string;
  categories: string[];
  category?: string;
  short_description: string;
  short_description_en?: string | null;
  content: PortableTextBlock[] | string | null;
  content_en?: PortableTextBlock[] | string | null;
  image_url: string | null;
  github_url: string | null;
  live_url: string | null;
  is_featured: boolean;
}

export interface ProjectCategory {
  id: string | number;
  name: string;
  slug?: string;
}

export interface Skill {
  id: string | number;
  name: string;
  category: "Hard Skill" | "Soft Skill" | "Tools" | string;
  icon_svg: string | null;
  icon_file: string | null;
}

export interface Experience {
  id: string | number;
  title_role: string;
  title_role_en?: string | null;
  company_organization: string;
  start_date: string;
  end_date: string | null;
  description: string;
  description_en?: string | null;
  type: string;
  type_color?: string;
}

export interface Achievement {
  id: string | number;
  title: string;
  title_en?: string | null;
  issuer: string;
  issuer_en?: string | null;
  date_received: string;
  certificate_file: string | null;
  credential_url: string | null;
}
