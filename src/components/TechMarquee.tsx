import Image from "next/image";
import { techLogoMap } from "@/data/techLogos";

const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Redux",
  "Firebase",
  "Supabase",
  "Stripe",
  "Figma",
  "Git",
];

function MarqueeLogoList({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className={`marquee-group ${hidden ? "marquee-duplicate" : ""}`}
      aria-hidden={hidden || undefined}
    >
      {marqueeItems.map((name) => {
        const src = techLogoMap[name];
        if (!src) return null;
        return (
          <div key={name} className="marquee-item">
            <Image
              src={src}
              alt={hidden ? "" : name}
              width={24}
              height={24}
              unoptimized
              className="marquee-item-img"
            />
            <span className="marquee-item-label">{name}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="marquee-section" aria-label="Technologies I work with">
      <div className="marquee-wrapper">
        <div className="marquee-track">
          <MarqueeLogoList />
          <MarqueeLogoList hidden />
        </div>
      </div>
    </div>
  );
}
