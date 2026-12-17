import verifiedCredentials from "@/data/verified-credentials.json"
import { portfolioConfig } from "@/data/portfolio.config"
import { SITE_URL } from "./site"

const { personal } = portfolioConfig

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`
const PROFILE_PAGE_ID = `${SITE_URL}/#profilepage`
// Same @id kalos.ltd uses for its Organization node, so search engines join the two sites.
const KALOS_ID = "https://kalos.ltd/#org"

function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: personal.displayName,
    alternateName: personal.name,
    url: SITE_URL,
    mainEntityOfPage: { "@id": PROFILE_PAGE_ID },
    image: `${SITE_URL}/opengraph-image`,
    jobTitle: [personal.roles.jobTitle, "Counter-Disinformation Researcher", "Offensive Security Lead"],
    worksFor: { "@id": KALOS_ID },
    description: personal.profileSummary,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dublin",
      addressCountry: "IE",
    },
    affiliation: {
      "@type": "ResearchOrganization",
      name: "EDMO Ireland (European Digital Media Observatory)",
      parentOrganization: { "@type": "CollegeOrUniversity", name: "Dublin City University" },
    },
    memberOf: {
      "@type": "ProgramMembership",
      programName: "ChangingTIDE Changemakers",
      hostingOrganization: {
        "@type": "Organization",
        name: "Trans European Policy Studies Association",
        alternateName: "TEPSA",
      },
    },
    award:
      "Selected participant, Council of Europe: Youth Facing Disinformation – Why Journalists Matter (Strasbourg, 2026)",
    hasCredential: verifiedCredentials,
    knowsAbout: [
      "Cybersecurity",
      "Digital Forensics",
      "Cryptography",
      "Applied Cryptography",
      "Public-Key Cryptography",
      "Ethical Hacking",
      "Penetration Testing",
      "Web Application Penetration Testing",
      "Social Engineering Testing",
      "OSINT",
      "Counter-Disinformation Research",
      "Foreign Information Manipulation and Interference (FIMI)",
      "Digital Services Act",
      "International Relations",
      "European Union Digital Policy",
      "Foreign Interference",
      "Python",
      "AI/ML Automation",
    ],
    sameAs: [
      personal.github,
      personal.linkedin,
      personal.tryhackme,
      personal.credly,
      personal.orcid,
      personal.wikidata,
      personal.edmoAuthor,
      personal.gravatar,
      personal.connectively,
    ],
  }
}

function kalosSchema() {
  return {
    "@type": "Organization",
    "@id": KALOS_ID,
    name: "Kalos",
    legalName: "Kalos Security Limited",
    alternateName: "Kalos Security",
    url: "https://kalos.ltd/",
    foundingDate: "2026-12-02",
    description: "Dublin penetration testing company testing websites and web applications, buildings, and staff awareness of phishing and scams for businesses in Ireland.",
    identifier: { "@type": "PropertyValue", propertyID: "CRO", value: "831883" },
    founder: [{ "@id": PERSON_ID }, { "@type": "Person", name: "Tomas Whooley" }, { "@type": "Person", name: "Rhys Garbutt" }],
    sameAs: ["https://www.linkedin.com/company/145584082/"],
  }
}

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: personal.displayName,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  }
}

function profilePageSchema() {
  return {
    "@type": "ProfilePage",
    "@id": PROFILE_PAGE_ID,
    url: SITE_URL,
    name: `${personal.displayName} — ${personal.roles.jobTitle}`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  }
}

export function structuredDataGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personSchema(), kalosSchema(), websiteSchema(), profilePageSchema()],
  }
}

type ProjectLike = {
  id: string
  name: string
  description: string
  tags: string[]
  githubUrl?: string
}

export function projectGraph(project: ProjectLike) {
  const url = `${SITE_URL}/projects/${project.id}`
  const isTool = /toolkit|instrument|system|pipeline|tool/i.test(project.description)
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isTool ? "SoftwareApplication" : "CreativeWork",
        "@id": `${url}#project`,
        name: project.name,
        description: project.description,
        url,
        keywords: project.tags.join(", "),
        author: { "@id": PERSON_ID },
        ...(isTool ? { applicationCategory: "DeveloperApplication" } : {}),
        ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/#projects` },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
    ],
  }
}

export function faqPageSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }
}
