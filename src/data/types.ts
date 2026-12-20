import type { ComponentType, ReactNode } from "react";

type Icon = ComponentType<{ className?: string }>;

// The shape both language versions of the site follow (resume.tsx and resume.ja.tsx).
export type ResumeData = {
  lang: "en" | "ja";
  name: string;
  initials: string;
  url: string;
  location: string;
  locationLink: string;
  headline: string;
  greeting: string;
  description: string;
  summary: string;
  avatarUrl: string;

  // Section headings and button text
  labels: {
    about: string;
    strengths: string;
    work: string;
    projectsPill: string;
    projectsTitle: string;
    skills: string;
    education: string;
    process: string;
    contactPill: string;
    contactTitle: string;
    email: string;
    home: string;
    theme: string;
    switchLanguage: string;
    switchLanguageHref: string;
  };

  strengths: {
    number: string;
    title: string;
    tagline: string;
    description: string;
    points: string[];
  }[];

  work: {
    company: string;
    title: string;
    location: string;
    href: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string;
  }[];

  projects: {
    title: string;
    domain: string;
    href: string;
    description: string;
    technologies: string[];
    links: { icon: ReactNode; type: string; href: string }[];
    image: string;
    video: string;
  }[];
  projectsNote: string;

  skills: { category: string; items: string[] }[];

  education: {
    school: string;
    href: string;
    degree: string;
    location: string;
    logoUrl: string;
    start: string;
    end: string;
    description: string;
  }[];

  process: {
    title: string;
    intro: string;
    steps: { number: string; title: string; description: string }[];
  };

  navbar: { href: string; icon: Icon; label: string }[];

  contact: {
    email: string;
    message: string;
    social: Record<
      string,
      { name: string; url: string; icon: Icon; navbar: boolean }
    >;
  };
};
