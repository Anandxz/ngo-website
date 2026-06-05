import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const adminEmail = process.env.SEED_ADMIN_EMAIL;
const adminPassword = process.env.SEED_ADMIN_PASSWORD;

if (!adminEmail || !adminPassword) {
  throw new Error("SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set before running prisma db seed.");
}

if (adminPassword.length < 12) {
  throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters long.");
}

const adminPasswordHash = await bcrypt.hash(adminPassword, 12);

await prisma.adminUser.upsert({
  where: { email: adminEmail.toLowerCase() },
  update: {
    name: "Site Admin",
    password: adminPasswordHash,
    role: "admin",
    active: true
  },
  create: {
    name: "Site Admin",
    email: adminEmail.toLowerCase(),
    password: adminPasswordHash,
    role: "admin",
    active: true
  }
});

const boardMembers = [
  {
    name: "Babul Prasad",
    slug: "babul-prasad",
    designation: "Chairman",
    bio:
      "has a bachelor's degree in English and an MBA in marketing from the Indian Institute of Business Management, Patna. He has completed a one-year fellowship at the University of Washington, Seattle. After working in the corporate sector, he joined development initiatives in Bihar and helped build IDF's community-focused work across rural regions.",
    imageUrl: "https://placehold.co/220x240.png/e8eef0/24485d?text=Babul+Prasad",
    facebookUrl: "https://facebook.com",
    twitterUrl: "https://twitter.com",
    linkedinUrl: "https://linkedin.com",
    order: 1,
    active: true
  },
  {
    name: "Manoj K. Verma",
    slug: "manoj-k-verma",
    designation: "Director",
    bio:
      "received his postgraduate diploma in rural development and management and has worked with national and international institutions. He joined IDF with a team of professionals who shared his vision of improving the quality of life of deprived communities.",
    imageUrl: "https://placehold.co/220x240.png/e8eef0/24485d?text=Manoj+K.+Verma",
    facebookUrl: "https://facebook.com",
    order: 2,
    active: true
  },
  {
    name: "Mahendra Pr. Suman",
    slug: "mahendra-pr-suman",
    designation: "Deputy Director",
    bio:
      "is a social activist and development professional with long experience in social development, academic, and media fields. He has supported grassroots processes and community-centered programmes across IDF's thematic areas.",
    imageUrl: "https://placehold.co/220x240.png/e8eef0/24485d?text=Mahendra+Pr.+Suman",
    order: 3,
    active: true
  }
];

const partners = [
  ["Reliance Foundation", "reliance-foundation", "CSR", 1],
  ["H.G. Foundation", "hg-foundation", "CSR", 2],
  ["LIC HFL", "lic-hfl", "CSR", 3],
  ["Mankind", "mankind", "CSR", 4],
  ["PWC", "pwc", "CSR", 5],
  ["HDFC Bank", "hdfc-bank", "CSR", 6],
  ["Tata Trusts", "tata-trusts", "CSR", 7],
  ["CONCOR", "concor", "CSR", 8],
  ["ITC Limited", "itc-limited", "CSR", 9],
  ["Syngenta Global", "syngenta-global", "CSR", 10],
  ["UNICEF India", "unicef-india", "UN Agencies", 1],
  ["UNDP", "undp", "UN Agencies", 2],
  ["UNFPA", "unfpa", "UN Agencies", 3],
  ["Kailash Satyarthi Children's Foundation", "kailash-satyarthi-childrens-foundation", "Foreign & Bilateral Agencies", 1],
  ["Nomi Network", "nomi-network", "Foreign & Bilateral Agencies", 2],
  ["Educate Girls", "educate-girls", "Foreign & Bilateral Agencies", 3],
  ["British Asian Trust", "british-asian-trust", "Foreign & Bilateral Agencies", 4],
  ["EngenderHealth", "engenderhealth", "Foreign & Bilateral Agencies", 5],
  ["Caritas India", "caritas-india", "Foreign & Bilateral Agencies", 6],
  ["Lutheran World Relief", "lutheran-world-relief", "Foreign & Bilateral Agencies", 7],
  ["CEDPA", "cedpa", "Foreign & Bilateral Agencies", 8],
  ["Geneva Global", "geneva-global", "Foreign & Bilateral Agencies", 9],
  ["ActionAid", "actionaid", "Foreign & Bilateral Agencies", 10],
  ["Charities Aid Foundation", "charities-aid-foundation", "Foreign & Bilateral Agencies", 11],
  ["CorStone", "corstone", "Foreign & Bilateral Agencies", 12]
];

const donors = [
  ["UNFPA", "unfpa-donor", "UN Agency", 1],
  ["UNICEF", "unicef-donor", "UN Agency", 2],
  ["UNDP", "undp-donor", "UN Agency", 3],
  ["Engender Health", "engender-health-donor", "Foreign Donors", 1],
  ["British Asia Trust", "british-asia-trust-donor", "Foreign Donors", 2],
  ["Educate Girls", "educate-girls-donor", "Foreign Donors", 3],
  ["NOMI Network", "nomi-network-donor", "Foreign Donors", 4],
  ["Kailash Satyarthi Children's Foundation", "kailash-satyarthi-childrens-foundation-donor", "Foreign Donors", 5],
  ["Action Aid", "action-aid-donor", "Foreign Donors", 6],
  ["Australian High Commission", "australian-high-commission-donor", "Foreign Donors", 7],
  ["OXFAM", "oxfam-donor", "Foreign Donors", 8],
  ["Pathfinder International", "pathfinder-international-donor", "Foreign Donors", 9],
  ["Plan International", "plan-international-donor", "Foreign Donors", 10],
  ["CAF India", "caf-india-donor", "CSR Corporate Donors", 1],
  ["LIC-HFL", "lic-hfl-donor", "CSR Corporate Donors", 2],
  ["HDFC Bank", "hdfc-bank-donor", "CSR Corporate Donors", 3],
  ["Syngenta Pvt Ltd", "syngenta-pvt-ltd-donor", "CSR Corporate Donors", 4],
  ["CONCOR India", "concor-india-donor", "CSR Corporate Donors", 5],
  ["ITC Limited", "itc-limited-donor", "CSR Corporate Donors", 6],
  ["Mankind Pharma", "mankind-pharma-donor", "CSR Corporate Donors", 7],
  ["PricewaterhouseCoopers (PwC) India Foundation", "pwc-india-foundation-donor", "CSR Corporate Donors", 8],
  ["Reliance Foundation", "reliance-foundation-donor", "CSR Corporate Donors", 9],
  ["H.G. Foundation", "hg-foundation-donor", "CSR Corporate Donors", 10],
  ["National Foundation of India", "national-foundation-of-india-donor", "National Donors", 1],
  ["Ajim Premji Philanthropic Initiatives (APPI)", "ajim-premji-philanthropic-initiatives-appi-donor", "National Donors", 2],
  ["XISS - Tata Trust", "xiss-tata-trust-donor", "National Donors", 3]
];

const caseStudies = [
  {
    title: "A Village Hero: Nitish - The Lifeline for village Livestock",
    slug: "village-hero-nitish-lifeline-village-livestock",
    excerpt: "A village youth becomes a lifeline for livestock through training and community trust.",
    featuredImageUrl: "/images/case-nitish.jpg",
    content:
      "A New Beginning\n\nNitish Kumar, an undergraduate Youth, from Rewar Village of Pakribarwan Block of Nawada lived with his family of ten, struggled with uncertainty and unemployment. Life seemed stagnant until IDF's intervention introduced him to a new possibility - becoming a Paravet.\n\nCurious but unsure, Nitish took a leap of faith. He trained for 5 days at DUVASU Mathura and 10 days at the project office, mastering Artificial insemination in goats, animal health care, vaccination and castration.\n\nStruggles and breakthroughs\n\nReturning home, he faced mockery and disbelief villagers laughed at his ambition, unwilling to trust their livestock in his hands. Even at home, he lacked space to store his medical kits. But Nitish didn't back down. He started small, offering low-cost treatments and emergency care. Slowly, the jokes faded, replaced by trust and appreciation.\n\nImpact and Recognition\n\nNitish is now recognized as a dependable livestock service provider in his village.",
    category: "Livelihood",
    personName: "Nitish Kumar",
    location: "Rewar Village, Nawada",
    order: 1,
    active: true
  },
  {
    title: "A community leader in genre and spirit signifying health improvements in village",
    slug: "community-leader-health-improvements-village",
    excerpt: "A frontline ICDS worker demonstrates how one person can improve health access in a village.",
    featuredImageUrl: "/images/case-community-leader.jpg",
    content:
      "Tara Kumari is an ICDS worker deployed at centre no. 88 in Taal Dasraha village of Dudhupura Panchayat in Samastipur district. The story tells about the commitment, motivation and unremitting efforts of a frontline functionary and reflects that how one person can make a difference in matters of improved health access to target audience.\n\nAnganwadi Worker is the community based functionary who has pivotal role in ICDS due to her close and continuous contact with the beneficiaries. Tara Kumari monitors the growth of children, organizes supplementary feeding, helps in organizing immunization sessions, distributes Vitamin A, Iron and Folic Acid supplements, treats minor ailments and refers cases to medical facilities.\n\nTraining enriched her learning and knowledge to deliver services efficiently. She participated in different orientations aimed at Reproductive, Maternal, Neo Natal & Child Health.",
    category: "Health",
    personName: "Tara Kumari",
    location: "Samastipur",
    order: 2,
    active: true
  },
  {
    title: "A champion taking stride for health improvement in the village",
    slug: "champion-health-improvement-village",
    excerpt: "A local champion works toward health improvement in the village.",
    featuredImageUrl: "/images/case-health-champion.jpg",
    content: "Add placeholder case study content for this story. The admin can edit it later.",
    category: "Health",
    order: 3,
    active: true
  }
];

const newsClips = [
  {
    title: "Nutrition improvement coverage",
    slug: "nutrition-improvement-coverage",
    imageUrl: "/images/news-clip-1.jpg",
    caption: "Coverage of IDF nutrition improvement efforts.",
    newspaperName: "Dainik Jagran",
    publishedDate: new Date("2025-04-27T00:00:00.000Z"),
    order: 1,
    active: true
  },
  {
    title: "Women training coverage",
    slug: "women-training-coverage",
    imageUrl: "/images/news-clip-2.jpg",
    caption: "Coverage of women training programme.",
    newspaperName: "Dainik Jagran",
    publishedDate: new Date("2025-04-27T00:00:00.000Z"),
    order: 2,
    active: true
  },
  {
    title: "Farmers irrigation coverage",
    slug: "farmers-irrigation-coverage",
    imageUrl: "/images/news-clip-3.jpg",
    caption: "Coverage of irrigation support for farmers.",
    newspaperName: "Local Newspaper",
    publishedDate: new Date("2024-12-20T00:00:00.000Z"),
    order: 3,
    active: true
  },
  {
    title: "Community event coverage",
    slug: "community-event-coverage",
    imageUrl: "/images/news-clip-4.jpg",
    caption: "Coverage of a community development event.",
    newspaperName: "Local Newspaper",
    publishedDate: new Date("2024-12-20T00:00:00.000Z"),
    order: 4,
    active: true
  }
];

const projectSeeds = [
  {
    title: "Work Force Development Programme",
    slug: "work-force-development-programme",
    funder: "Nomi Network",
    donor: "Nomi Network",
    location: "Muzaffarpur District of Bihar",
    outreach: "The project aims to covers 40 Villages from 2 blocks of Muzaffarpur District, Bihar.",
    brief:
      "IDF is working in collaboration with Nomi Network in a \"Work Force Development Programme\" (WFD) and implementing the project at Minapur and Mushari blocks of Muzaffarpur district with the aim of empowering women aged 18 to 45 from at-risk families in 40 villages by enhancing their economic and social resilience. It seeks to reduce vulnerabilities to slavery and trafficking, enabling them to lead dignified lives. The objectives include increasing women's income levels for self-reliance, providing vocational and entrepreneurial training for sustainable livelihoods, and nurturing life skills to boost confidence and leadership.\n\nThis initiative focuses on empowering young women through structured training programs aimed at enhancing life skills, technical competencies, and employability.",
    bannerImageUrl: "/images/projects-banner.jpg",
    status: "current",
    order: 0,
    active: true
  },
  ["JIWAN", "jiwan-project-3", "Tata Trust", "current", 1],
  ["PROSPER", "prosper-project", "Mankind Pharma", "current", 2],
  ["Saksham", "saksham-project", "H.G. Foundation", "current", 3],
  ["Quality Education Initiative", "quality-education-initiative", "CSR Partner", "current", 4],
  ["Strengthening Local Governance for Effective Service Delivery", "strengthening-local-governance-effective-service-delivery", "ITC Limited", "completed", 1],
  ["Adapting to Climate Change to Promote Disaster Risk Reduction", "adapting-climate-change-disaster-risk-reduction", "OXFAM India", "completed", 2],
  ["Addressing Kala Azar and Health and Sanitation in North Bihar", "addressing-kala-azar-health-sanitation-north-bihar", "CAF India", "completed", 3],
  ["Bringing Water and Sanitation to Rural Schools", "bringing-water-sanitation-rural-schools", "Simavi", "completed", 4],
  ["Building Community-Based Leaders", "building-community-based-leaders", "XISS - Tata Trust", "completed", 5],
  ["Campaigning for Safe Abortion Awareness", "campaigning-safe-abortion-awareness", "Ipas", "completed", 6],
  ["Combating Human Trafficking in Rural Communities", "combating-human-trafficking-rural-communities", "Geneva Global", "completed", 7],
  ["Creating Sustainable Action on Community Health", "creating-sustainable-action-community-health", "Simavi", "completed", 8],
  ["Empowering Dalit Women and Enhancing Livelihoods", "empowering-dalit-women-enhancing-livelihoods", "Lutheran World Relief", "completed", 9],
  ["Encouraging Child-Centered Community Development", "encouraging-child-centered-community-development", "Plan International", "completed", 10]
];

const annualReports = [
  ["IDF Annual Report", "idf-annual-report-2024-25", "2024-25", "/images/reports/annual-report-2024-25.jpg", "/sample-pdfs/annual-report-2024-25.pdf", 1],
  ["IDF Annual Report", "idf-annual-report-2023-24", "2023-24", "/images/reports/annual-report-2023-24.jpg", "/sample-pdfs/annual-report-2023-24.pdf", 2],
  ["IDF Annual Report", "idf-annual-report-2022-23", "2022-23", "/images/reports/annual-report-2022-23.jpg", "/sample-pdfs/annual-report-2022-23.pdf", 3],
  ["IDF Annual Report", "idf-annual-report-2021-22", "2021-22", "/images/reports/annual-report-2021-22.jpg", "/sample-pdfs/annual-report-2021-22.pdf", 4],
  ["IDF Annual Report", "idf-annual-report-2020-21", "2020-21", "/images/reports/annual-report-2020-21.jpg", "/sample-pdfs/annual-report-2020-21.pdf", 5],
  ["IDF Annual Report", "idf-annual-report-2019-20", "2019-20", "/images/reports/annual-report-2019-20.jpg", "/sample-pdfs/annual-report-2019-20.pdf", 6]
];

const organisationFinancialReports = [
  ["2024-2025", "organisation-financial-status-2024-2025", false, 1],
  ["2023-2024", "organisation-financial-status-2023-2024", true, 2],
  ["2022-2023", "organisation-financial-status-2022-2023", true, 3],
  ["2021-2022", "organisation-financial-status-2021-2022", true, 4],
  ["2020-2021", "organisation-financial-status-2020-2021", true, 5],
  ["2019-2020", "organisation-financial-status-2019-2020", true, 6],
  ["2018-2019", "organisation-financial-status-2018-2019", false, 7],
  ["2017-2018", "organisation-financial-status-2017-2018", false, 8],
  ["2016-2017", "organisation-financial-status-2016-2017", false, 9],
  ["2015-2016", "organisation-financial-status-2015-2016", false, 10],
  ["2014-2015", "organisation-financial-status-2014-2015", false, 11]
];

const galleryTopics = [
  {
    title: "Adolescent Issues & their Fullness of life",
    slug: "adolescent-issues-fullness-of-life",
    order: 1,
    images: [
      "/images/gallery/adolescent-1.jpg",
      "/images/gallery/adolescent-2.jpg",
      "/images/gallery/adolescent-3.jpg",
      "/images/gallery/adolescent-4.jpg"
    ]
  },
  {
    title: "Child Protection care and development",
    slug: "child-protection-care-and-development",
    order: 2,
    images: [
      "/images/gallery/child-protection-1.jpg",
      "/images/gallery/child-protection-2.jpg",
      "/images/gallery/child-protection-3.jpg",
      "/images/gallery/child-protection-4.jpg"
    ]
  },
  {
    title: "Livelihood Protection and Enhancement",
    slug: "livelihood-protection-and-enhancement",
    order: 3,
    images: [
      "/images/gallery/livelihood-1.jpg",
      "/images/gallery/livelihood-2.jpg"
    ]
  }
];

for (const member of boardMembers) {
  await prisma.boardMember.upsert({
    where: { slug: member.slug },
    update: member,
    create: member
  });
}

for (const [name, slug, category, order] of partners) {
  await prisma.partner.upsert({
    where: { slug },
    update: {
      name,
      category,
      logoUrl: `https://placehold.co/260x120.png/ffffff/24485d?text=${encodeURIComponent(name)}`,
      websiteUrl: "https://example.com",
      order,
      active: true
    },
    create: {
      name,
      slug,
      category,
      logoUrl: `https://placehold.co/260x120.png/ffffff/24485d?text=${encodeURIComponent(name)}`,
      websiteUrl: "https://example.com",
      order,
      active: true
    }
  });
}

for (const [name, slug, category, order] of donors) {
  await prisma.donor.upsert({
    where: { slug },
    update: {
      name,
      category,
      order,
      active: true
    },
    create: {
      name,
      slug,
      category,
      order,
      active: true
    }
  });
}

for (const caseStudy of caseStudies) {
  await prisma.caseStudy.upsert({
    where: { slug: caseStudy.slug },
    update: caseStudy,
    create: caseStudy
  });
}

for (const newsClip of newsClips) {
  await prisma.newsClip.upsert({
    where: { slug: newsClip.slug },
    update: newsClip,
    create: newsClip
  });
}

for (const projectSeed of projectSeeds) {
  const project = Array.isArray(projectSeed)
    ? {
        title: projectSeed[0],
        slug: projectSeed[1],
        funder: projectSeed[2],
        donor: projectSeed[2],
        status: projectSeed[3],
        order: projectSeed[4],
        active: true
      }
    : projectSeed;

  await prisma.project.upsert({
    where: { slug: project.slug },
    update: project,
    create: project
  });
}

for (const [title, slug, yearLabel, coverImageUrl, pdfUrl, order] of annualReports) {
  await prisma.annualReport.upsert({
    where: { slug },
    update: {
      title,
      yearLabel,
      coverImageUrl,
      pdfUrl,
      order,
      active: true
    },
    create: {
      title,
      slug,
      yearLabel,
      coverImageUrl,
      pdfUrl,
      order,
      active: true
    }
  });
}

for (const [yearLabel, slug, hasItReturn, order] of organisationFinancialReports) {
  await prisma.organisationFinancialReport.upsert({
    where: { slug },
    update: {
      yearLabel,
      receiptsPaymentsUrl: `/sample-pdfs/financial/${slug}-receipts-payments.pdf`,
      incomeExpenditureUrl: `/sample-pdfs/financial/${slug}-income-expenditure.pdf`,
      balanceSheetUrl: `/sample-pdfs/financial/${slug}-balance-sheet.pdf`,
      itReturnUrl: hasItReturn ? `/sample-pdfs/financial/${slug}-it-return.pdf` : null,
      order,
      active: true
    },
    create: {
      yearLabel,
      slug,
      receiptsPaymentsUrl: `/sample-pdfs/financial/${slug}-receipts-payments.pdf`,
      incomeExpenditureUrl: `/sample-pdfs/financial/${slug}-income-expenditure.pdf`,
      balanceSheetUrl: `/sample-pdfs/financial/${slug}-balance-sheet.pdf`,
      itReturnUrl: hasItReturn ? `/sample-pdfs/financial/${slug}-it-return.pdf` : null,
      order,
      active: true
    }
  });
}

for (const topic of galleryTopics) {
  const galleryTopic = await prisma.galleryTopic.upsert({
    where: { slug: topic.slug },
    update: {
      title: topic.title,
      order: topic.order,
      active: true
    },
    create: {
      title: topic.title,
      slug: topic.slug,
      order: topic.order,
      active: true
    }
  });

  for (const [index, imageUrl] of topic.images.entries()) {
    const slugSafePath = imageUrl.replace(/[^a-z0-9]/gi, "-").toLowerCase();
    await prisma.galleryImage.upsert({
      where: { id: `${topic.slug}-${index + 1}` },
      update: {
        topicId: galleryTopic.id,
        imageUrl,
        altText: `${topic.title} image ${index + 1}`,
        order: index + 1,
        active: true
      },
      create: {
        id: `${topic.slug}-${index + 1}`,
        topicId: galleryTopic.id,
        imageUrl,
        imagePublicId: slugSafePath,
        altText: `${topic.title} image ${index + 1}`,
        order: index + 1,
        active: true
      }
    });
  }
}

await prisma.$disconnect();
