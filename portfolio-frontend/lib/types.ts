export interface ProfileSetting {
  id: number;
  full_name: string;
  brand_name: string | null;
  role_title: string;
  hero_headline: string;
  hero_description: string;
  is_open_to_work: boolean;
  open_to_work_text: string;
  specializations: string[];
  avatar_url: string | null;
  cv_url: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  email: string | null;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  short_description: string;
  content: string;
  image_url: string | null;
  github_url: string | null;
  live_url: string | null;
  is_featured: boolean;
}

export interface ProjectCategory {
  id: number;
  name: string;
}

export interface Skill {
  id: number;
  name: string;
  category: "Hard Skill" | "Soft Skill" | "Tools" | string;
  icon_svg: string | null;
  icon_file: string | null;
}

export interface Experience {
  id: number;
  title_role: string;
  company_organization: string;
  start_date: string;
  end_date: string | null;
  description: string;
  type: string;
  type_color?: string;
}

export interface Achievement {
  id: number;
  title: string;
  issuer: string;
  date_received: string;
  certificate_file: string | null;
  credential_url: string | null;
}
