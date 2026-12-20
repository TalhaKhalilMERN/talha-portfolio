"use client";

import { useState } from "react";
import Image from "next/image";

interface TechLogoImgProps {
  src: string;
  alt: string;
}

export default function TechLogoImg({ src, alt }: TechLogoImgProps) {
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  return (
    <Image
      src={src}
      alt={alt}
      width={16}
      height={16}
      unoptimized
      style={{ objectFit: "contain" }}
      onError={() => setFailed(true)}
    />
  );
}
