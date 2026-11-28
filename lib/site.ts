// Vercel sets this automatically on deploys; localhost when running locally
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const socials = [
  { label: "Instagram", handle: "@cultreboat", href: "https://www.instagram.com/cultreboat/" },
  { label: "LinkedIn", handle: "Cultre Boat", href: "https://www.linkedin.com/company/cultre-boat" },
  { label: "Facebook", handle: "Cultre Boat", href: "https://www.facebook.com/CultreBoat/" },
];