export interface Experience {
  role: string;
  company: string;
  duration: string;
  location: string;
  points: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  graduation: string;
}

export interface Project {
  name: string;
  description: string;
  tech: string;
  demoLink?: string;
  type: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ResumeData {
  name: string;
  contact: {
    phone: string;
    email: string;
    linkedin: string;
    portfolio: string;
  };
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  certifications: string[];
  projects: Project[];
}