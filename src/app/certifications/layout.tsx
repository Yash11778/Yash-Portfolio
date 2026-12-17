import type { Metadata } from "next";
import { config } from "@/data/config";

export const metadata: Metadata = {
  title: "Certifications & IP",
  description: `Government of India copyrights and certifications held by Yash Dharme, including SkillPilot, QuantLabs and Google Cloud Arcade Champion.`,
  alternates: {
    canonical: `${config.site}/certifications`,
  },
  openGraph: {
    title: `Certifications & IP | Yash Dharme — Full Stack Developer`,
    description: `Government of India copyrights and certifications held by Yash Dharme.`,
    url: `${config.site}/certifications`,
    images: [{ url: config.ogImg, width: 1200, height: 630, alt: "Yash Dharme Certifications" }],
  },
  twitter: {
    title: `Certifications & IP | Yash Dharme`,
    description: `Government of India copyrights and certifications held by Yash Dharme.`,
  },
};

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
