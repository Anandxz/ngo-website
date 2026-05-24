export interface ProjectGalleryImage {
  id: string;
  imageUrl: string;
  alt: string;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  funder?: string;
  donor?: string;
  location?: string;
  outreach?: string;
  brief?: string;
  summary?: string;
  content?: string;
  bannerImage?: string;
  galleryImages?: ProjectGalleryImage[];
  imageUrl?: string;
  imagePublicId?: string;
  category?: string;
  status: "current" | "completed";
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export const projects: Project[] = [
  {
    id: "wfd",
    title: "Work Force Development Programme",
    slug: "work-force-development-programme",
    funder: "Nomi Network",
    donor: "Nomi Network",
    location: "Muzaffarpur District of Bihar",
    outreach: "The project aims to covers 40 Villages from 2 blocks of Muzaffarpur District, Bihar.",
    bannerImage: "/images/projects-banner.jpg",
    brief:
      "IDF is working in collaboration with Nomi Network in a \"Work Force Development Programme\" (WFD) and implementing the project at Minapur and Mushari blocks of Muzaffarpur district with the aim of empowering women aged 18 to 45 from at-risk families in 40 villages by enhancing their economic and social resilience. It seeks to reduce vulnerabilities to slavery and trafficking, enabling them to lead dignified lives. The objectives include increasing women's income levels for self-reliance, providing vocational and entrepreneurial training for sustainable livelihoods, and nurturing life skills to boost confidence and leadership. Additionally, the project focuses on raising awareness about rights, health, and economic opportunities while promoting community action against child marriage, labor, and abuse. Strengthening protection mechanisms and monitoring systems to prevent illegal migration and trafficking is also a key priority.\n\nThis initiative focuses on empowering young women through a series of structured training programs aimed at enhancing their life skills, technical competencies, and employability. The program begins with a three-day life skills training based on the UN framework, covering self-awareness, communication, problem-solving, and stress management to boost confidence and resilience. Following this, technical training prepares women for self-employment or job placement by equipping them with knowledge on workplace dynamics, quality work practices, and practical livelihood skills.",
    galleryImages: [
      {
        id: "1",
        imageUrl: "/images/project-wfd-1.jpg",
        alt: "Work Force Development Programme image 1",
        order: 1
      },
      {
        id: "2",
        imageUrl: "/images/project-wfd-2.jpg",
        alt: "Work Force Development Programme image 2",
        order: 2
      }
    ],
    status: "current",
    order: 0,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "1",
    title: "JIWAN",
    slug: "jiwan-project-3",
    funder: "Tata Trust",
    status: "current",
    order: 1,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "2",
    title: "PROSPER",
    slug: "prosper-project",
    funder: "Mankind Pharma",
    status: "current",
    order: 2,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "3",
    title: "Saksham",
    slug: "saksham-project",
    funder: "H.G. Foundation",
    status: "current",
    order: 3,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "4",
    title: "Quality Education Initiative",
    slug: "quality-education-initiative",
    funder: "CSR Partner",
    status: "current",
    order: 4,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "5",
    title: "Strengthening Local Governance for Effective Service Delivery",
    slug: "strengthening-local-governance-effective-service-delivery",
    funder: "ITC Limited",
    status: "completed",
    order: 1,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "6",
    title: "Adapting to Climate Change to Promote Disaster Risk Reduction",
    slug: "adapting-climate-change-disaster-risk-reduction",
    funder: "OXFAM India",
    status: "completed",
    order: 2,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "7",
    title: "Addressing Kala Azar and Health and Sanitation in North Bihar",
    slug: "addressing-kala-azar-health-sanitation-north-bihar",
    funder: "CAF India",
    status: "completed",
    order: 3,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "8",
    title: "Bringing Water and Sanitation to Rural Schools",
    slug: "bringing-water-sanitation-rural-schools",
    funder: "Simavi",
    status: "completed",
    order: 4,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "9",
    title: "Building Community-Based Leaders",
    slug: "building-community-based-leaders",
    funder: "XISS - Tata Trust",
    status: "completed",
    order: 5,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "10",
    title: "Campaigning for Safe Abortion Awareness",
    slug: "campaigning-safe-abortion-awareness",
    funder: "Ipas",
    status: "completed",
    order: 6,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "11",
    title: "Combating Human Trafficking in Rural Communities",
    slug: "combating-human-trafficking-rural-communities",
    funder: "Geneva Global",
    status: "completed",
    order: 7,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "12",
    title: "Creating Sustainable Action on Community Health",
    slug: "creating-sustainable-action-community-health",
    funder: "Simavi",
    status: "completed",
    order: 8,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "13",
    title: "Empowering Dalit Women and Enhancing Livelihoods",
    slug: "empowering-dalit-women-enhancing-livelihoods",
    funder: "Lutheran World Relief",
    status: "completed",
    order: 9,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  {
    id: "14",
    title: "Encouraging Child-Centered Community Development",
    slug: "encouraging-child-centered-community-development",
    funder: "Plan International",
    status: "completed",
    order: 10,
    active: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z"
  }
];

export const currentProjects = projects
  .filter((project) => project.active && project.status === "current")
  .sort((a, b) => a.order - b.order);

export const completedProjects = projects
  .filter((project) => project.active && project.status === "completed")
  .sort((a, b) => a.order - b.order);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.active && project.slug === slug);
}
