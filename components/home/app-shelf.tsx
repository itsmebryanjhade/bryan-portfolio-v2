"use client";

import Image from "next/image";
import { HalalanLogo } from "@/components/ui/brand-icons";
import type { PosterData, Project } from "@/content/types";

type Action = { kind: "web"; href: string } | { kind: "case"; href: string };

export type ShelfItem = {
  project: Project;
  meta: string;
  blurb: string;
  /** Brand colour the home page light takes on under this card. */
  rgb: [number, number, number];
  poster: PosterData;
  /** Image path, or "halalan" for the vector mark. */
  logo: string;
  actions: Action[];
};

export function Logo({ logo, className }: { logo: string; className: string }) {
  if (logo === "halalan") return <HalalanLogo className={className} />;
  return (
    <span className={`relative block ${className}`}>
      <Image src={logo} alt="" fill sizes="96px" unoptimized loading="eager" className="object-contain" />
    </span>
  );
}
