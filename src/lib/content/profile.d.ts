export type ProjectStatus = 'LIVE' | 'BETA' | 'PRIVATE' | 'ARCHIVE';

export interface ProfileContact {
  email: string;
  phone: string;
  city: string;
  github: string;
  linkedin: string;
  blog: string;
}

export interface ProfileProject {
  id: string;
  slug: string;
  status: ProjectStatus;
  tags: string[];
  tech: string[];
  // From localized file (merged by id):
  title: string;
  description: string;
  metrics: string[];
}

export interface ProfileCoreArea {
  icon: string; // Material Symbol name, e.g. "devices"
  tags: string[];
  // From localized file (merged by icon):
  title: string;
  description: string;
}

export interface ProfileExperienceCommon {
  id: string;
  slug: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  period: string;
  company: string;
  role: string;
  tags: string[];
}

export interface ProfileExperience extends ProfileExperienceCommon {
  description: string;
  bullets: string[];
  metrics: string[];
}

export interface ProfileCommunityEntry {
  label: string;
  title: string;
  description: string;
}

export interface ProfileCertification {
  id: number;
  content: string;
  date: string;
}

export interface ProfileVideo {
  id: string;
  url: string;
  type: 'CONFERENCE' | 'TUTORIAL' | 'LIVE';
  lang: 'en' | 'it';
  isFeatured?: boolean;
  // Merged from localized
  title: string;
  description: string;
}

export interface Profile {
  // From common.json
  contact: ProfileContact;
  stack: string[];
  certifications: ProfileCertification[];
  // Merged (common + localized)
  projects: ProfileProject[];
  coreAreas: ProfileCoreArea[];
  videos: ProfileVideo[];
  // From localized only
  name: string;
  role: string;
  bio: string;
  experiences: ProfileExperience[];
  community: ProfileCommunityEntry[];
}
