import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import type { ResumeData } from "./types";

// English version of the site's content (shown at /).
// The Japanese version is in resume.ja.tsx (shown at /ja); it reuses the
// URL, photo, email and social links from this file.
// Fields left as "" (empty) are hidden on the page until you fill them in — search for TODO.

export const DATA: ResumeData = {
  lang: "en",
  name: "Hisamu Gomi",
  initials: "HG",
  url: "https://hisamugomi.vercel.app",
  location: "Tokyo, Japan",
  locationLink: "https://www.google.com/maps/place/Tokyo",
  headline:
    "Microsoft Security × Business Analysis × Japanese–English Communication",
  greeting: "Hi, I'm Hisamu",
  description:
    "Helping Japanese and international teams turn business and security requirements into practical, testable IT solutions.",
  summary: `I am an IT professional based in Tokyo, Japan, currently working in systems integration and enterprise IT projects. My experience includes Microsoft security-related projects, requirements analysis, technical investigation, and the preparation of implementation and testing documentation.

**Technology is a tool. Solving the right problem is what matters.** I believe successful technology projects start with understanding the problem rather than immediately choosing a solution. Whether working with technical teams or business stakeholders, I focus on identifying objectives, understanding operational challenges, and translating requirements into practical solutions.

Having lived in Japan, Canada, and several countries across Africa and Europe, I am comfortable working with people from different cultural and professional backgrounds. I am particularly interested in opportunities that combine Microsoft technology, business problem-solving, and international collaboration.`,
  avatarUrl: "/me.jpg",

  labels: {
    about: "About",
    strengths: "What I Bring",
    work: "Professional Experience",
    projectsPill: "Projects",
    projectsTitle: "Selected Project Experience",
    skills: "Skills",
    education: "Education",
    process: "How I Work",
    contactPill: "Contact",
    contactTitle: "Let's Connect",
    email: "Email",
    home: "Home",
    theme: "Theme",
    switchLanguage: "日本語",
    switchLanguageHref: "/ja",
  },

  strengths: [
    {
      number: "01",
      title: "Microsoft Security Knowledge",
      tagline:
        "Understanding how organizations protect identities, systems, and information.",
      description:
        "I have experience supporting projects involving Microsoft security technologies, including Microsoft Entra ID and Microsoft Purview. I continuously develop my technical knowledge through professional assignments, Microsoft Learn, and hands-on testing.",
      points: [
        "Identity and access management",
        "Multi-factor authentication",
        "Entra Conditional Access",
        "Purview Data Loss Prevention (DLP)",
        "Sensitivity labels & information protection",
        "Microsoft 365 security governance",
      ],
    },
    {
      number: "02",
      title: "Business-Oriented Problem Solving",
      tagline:
        "I focus on understanding what customers actually need—not just what they initially request.",
      description:
        "Through my involvement in requirements-definition projects, I have gained experience investigating business processes, interviewing stakeholders, and identifying opportunities for system improvements. I start by understanding the purpose behind a requirement before determining how technology should address it.",
      points: [
        "Stakeholder interviews",
        "Business requirements analysis",
        "Business process investigation",
        "Functional requirements definition",
        "Technical solution evaluation",
        "Documentation and test planning",
      ],
    },
    {
      number: "03",
      title: "International Communication",
      tagline: "More than speaking two languages—connecting people across them.",
      description:
        "Having lived and studied internationally, I am comfortable communicating with people from different cultural backgrounds. I speak Japanese and English fluently, and I aim to help Japanese and international teams communicate technical requirements clearly, reduce misunderstandings, and collaborate effectively.",
      points: [],
    },
  ],

  work: [
    {
      company: "Systems Integration & Enterprise IT Projects",
      title: "IT Professional",
      location: "Tokyo, Japan",
      href: "", // TODO (optional): company website
      logoUrl: "", // TODO (optional): put a logo in /public and reference it, e.g. "/company.png"
      start: "", // TODO: e.g. "Apr 2024"
      end: "Present",
      description: `Currently involved in enterprise IT projects focused on Microsoft technologies, security, and systems implementation.

- Supporting technical investigation and requirements analysis for Microsoft 365 projects
- Researching Microsoft Entra ID and Microsoft Purview capabilities
- Preparing technical documentation, implementation procedures, and test specifications
- Evaluating technical requirements, product limitations, and possible solutions
- Supporting business requirements definition through stakeholder interviews and process analysis`,
    },
    {
      company: "IT Operations & Business Process Analysis",
      title: "Previous Professional Experience",
      location: "Japan",
      href: "",
      logoUrl: "",
      start: "", // TODO: e.g. "2022"
      end: "", // TODO: e.g. "2024"
      description: `Experience with IT asset refurbishment and e-commerce-related operations.

- IT asset processing and operational workflows
- Procurement and inventory processes
- E-commerce operations and business systems
- Identifying opportunities for operational efficiency improvements

This experience helped develop my interest in applying technology to practical business challenges.`,
    },
  ],

  projects: [
    {
      title: "Microsoft Entra ID: MFA Registration & Identity Security",
      domain: "Identity & Access Management",
      href: "",
      description: `**Challenge:** Supporting the introduction of stronger authentication controls across an organization requires technical planning, clear user instructions, and consideration of different user environments.

**My involvement:**
- Investigating MFA registration and authentication methods
- Examining Microsoft Entra configuration options and licensing requirements
- Supporting end-user registration procedures and documentation
- Preparing and evaluating authentication test scenarios`,
      technologies: [
        "Microsoft Entra ID",
        "Microsoft Authenticator",
        "Conditional Access",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Microsoft Purview: Information Protection & DLP",
      domain: "Data Security & Governance",
      href: "",
      description: `**Challenge:** Organizations need to protect confidential business information while allowing employees to collaborate effectively using Microsoft 365.

**My involvement:**
- Investigating sensitivity-label and DLP capabilities
- Evaluating information-sharing restrictions and policy behavior
- Researching Microsoft 365 licensing requirements
- Preparing configuration and testing procedures
- Examining information-protection considerations for Microsoft 365 Copilot`,
      technologies: [
        "Microsoft Purview",
        "Microsoft 365",
        "SharePoint",
        "Sensitivity Labels",
        "DLP",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "B2B E-Commerce System: Requirements Definition",
      domain: "Business Analysis & Systems Integration",
      href: "",
      description: `**Challenge:** Supporting the design of a B2B ordering system that reflects how customers and employees actually perform their daily work.

**My involvement:**
- Participating in requirements-definition activities
- Investigating existing ordering processes
- Supporting stakeholder interviews
- Evaluating potential system functions and workflows
- Comparing possible implementation approaches`,
      technologies: [
        "Business Analysis",
        "Requirements Definition",
        "Stakeholder Communication",
        "Solution Evaluation",
      ],
      links: [],
      image: "",
      video: "",
    },
  ],
  projectsNote:
    "Project descriptions are generalized to protect confidential business and customer information.",

  skills: [
    {
      category: "Microsoft Security",
      items: [
        "Microsoft Entra ID",
        "Multi-Factor Authentication",
        "Conditional Access",
        "Microsoft Purview",
        "Data Loss Prevention",
        "Sensitivity Labels",
        "Microsoft 365 Security",
      ],
    },
    {
      category: "IT Consulting & Project Delivery",
      items: [
        "Requirements Analysis",
        "Business Process Analysis",
        "Technical Documentation",
        "Functional Requirements",
        "Test Planning",
        "Stakeholder Communication",
        "Solution Research",
      ],
    },
    {
      category: "Business & Analytical",
      items: [
        "Operational Analysis",
        "Data Analysis",
        "Process Improvement",
        "Problem Identification",
        "Hypothesis-Driven Problem Solving",
      ],
    },
    {
      category: "Languages",
      items: ["Japanese — Fluent / Native", "English — Fluent"],
    },
  ],

  education: [
    {
      school: "University of Lethbridge",
      href: "https://www.ulethbridge.ca",
      degree: "Bachelor's Degree in Psychology",
      location: "Canada",
      logoUrl: "",
      start: "", // TODO (optional)
      end: "", // TODO (optional)
      description:
        "Studied psychology, including analytical and research-oriented approaches to understanding human behavior. My university experience strengthened my critical thinking, research, and cross-cultural communication skills.",
    },
  ],

  process: {
    title: "Understand. Analyze. Design. Validate.",
    intro: "",
    steps: [
      {
        number: "01",
        title: "Understand the Objective",
        description:
          "Clarify the business problem, requirements, and expected outcome.",
      },
      {
        number: "02",
        title: "Analyze the Situation",
        description:
          "Investigate existing processes, technical constraints, and possible solutions.",
      },
      {
        number: "03",
        title: "Develop a Solution",
        description:
          "Propose an approach that balances business requirements, technical feasibility, and implementation effort.",
      },
      {
        number: "04",
        title: "Validate the Results",
        description:
          "Use testing, documentation, and stakeholder feedback to evaluate whether the proposed solution meets its objectives.",
      },
    ],
  },

  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],

  contact: {
    email: "hisamug+work@gmail.com", // TODO: the address you want shown publicly, e.g. "you@example.com"
    message:
      "I am interested in connecting with IT professionals, Microsoft security specialists, consultants, and organizations working on international technology projects — particularly opportunities involving Microsoft security, IT requirements analysis, and collaboration between Japanese and English-speaking teams.",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "www.linkedin.com/in/hisamu-gomi-7780922bb", // TODO: your LinkedIn profile URL
        icon: Icons.linkedin,
        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/hisamugomi",
        icon: Icons.github,
        navbar: true,
      },
    },
  },
};
