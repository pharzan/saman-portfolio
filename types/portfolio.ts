export interface ProjectImage {
  src?: string;
  alt: string;
  placeholder: string;
}

export interface Project {
  id: string;
  title: string;
  description: string[];
  images: ProjectImage[];
}

export interface ProjectCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: {
    type: 'svg' | 'text';
    content: string;
  };
  gradient: string;
  projects: Project[];
  seoKeywords: string[];
}

export interface SiteMetadata {
  title: string;
  description: string;
  author: string;
  url: string;
  keywords: string[];
  social: {
    email?: string;
    linkedin?: string;
    behance?: string;
    instagram?: string;
  };
}
