export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  focus: string;
  linkedin: string;
  initials: string;
  gradient: string;
}

export interface Stat {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
  target?: number;
}

export interface RoadmapItem {
  year: string;
  title: string;
  description: string;
}

export interface SpecCard {
  icon: string;
  title: string;
  description: string;
  details: { label: string; value: string }[];
}

export interface UseCase {
  icon: string;
  title: string;
  description: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface Achievement {
  icon: string;
  title: string;
  description: string;
  date: string;
  link?: string;
  linkText?: string;
}

export interface Partner {
  icon: string;
  name: string;
  description: string;
}

export interface JobListing {
  role: string;
  department: string;
  location: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

export interface NavLink {
  path: string;
  labelKey: string;
}
