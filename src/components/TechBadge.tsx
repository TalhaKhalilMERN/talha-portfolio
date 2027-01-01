import TechLogoImg from "./TechLogoImg";
import { techLogoMap } from "@/data/techLogos";

interface TechBadgeProps {
  tech: string;
  variant?: "light" | "dark";
}

export default function TechBadge({ tech, variant = "light" }: TechBadgeProps) {
  const logoUrl = techLogoMap[tech];
  const badgeClass = variant === "dark" ? "tech-badge-dark" : "tech-badge";

  if (tech.includes("Zustand")) {
    return (
      <span className={`${badgeClass} zustand-badge`}>
        <span className="zustand-icon" aria-hidden="true">
          Z
        </span>
        <span>{tech}</span>
      </span>
    );
  }

  if (tech.includes("Tap Payments")) {
    return (
      <span className={badgeClass}>
        <span style={{ fontSize: "14px" }} aria-hidden="true">
          💳
        </span>
        <span>{tech}</span>
      </span>
    );
  }

  return (
    <span className={badgeClass}>
      {logoUrl && <TechLogoImg src={logoUrl} alt={tech} />}
      <span>{tech}</span>
    </span>
  );
}
