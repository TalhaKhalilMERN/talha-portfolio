const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim().replace(/\/+$/, "")}`
    : "http://localhost:3000");

export const siteConfig = {
  url: rawSiteUrl,
  ogImage: `${rawSiteUrl}/opengraph-image`,
  name: "Talha Khalil",
  jobTitle: "Frontend Developer",
  title: "Talha Khalil | Frontend Developer | React & Next.js Specialist",
  description:
    "Talha Khalil — Frontend Developer specializing in React.js, Next.js, TypeScript, and modern responsive web applications.",
  githubUrl: "https://github.com/TalhaKhalilMERN",
  linkedinUrl: "https://linkedin.com/in/talha-khalil-9415b02a4",
} as const;
