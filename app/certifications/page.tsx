import type { Metadata } from "next";
import Image from "next/image";
import { badges } from "@/content/badges";
import { certifications } from "@/content/certifications";
import type { Certification } from "@/content/types";
import { PAGE_FRAME } from "@/components/ui/page-frame";
import { BackButton } from "@/components/ui/back-button";
import { CertGrid } from "@/components/certs/cert-grid";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Certificates earned by Bryan Jhade B. Ebuan, including the Google AI Professional Certificate and Cisco Networking Academy courses.",
  alternates: { canonical: "/certifications" },
};

const topics: Certification["topic"][] = ["AI", "Hackathon", "Computer science", "Game development"];
const count = (n: number) => String(n).padStart(2, "0");

function GroupHeading({ id, label, n }: { id: string; label: string; n: number }) {
  return (
    <div className="mb-4 flex items-baseline justify-between border-b border-border pb-3">
      <h2 id={id} className="mono-label text-faint">
        {label}
      </h2>
      <span className="mono-label text-faint">{count(n)}</span>
    </div>
  );
}

export default function CertificationsPage() {
  const standalone = badges.filter((b) => !b.certification);
  const verified = badges.flatMap((b) => (b.certification ? [b.certification] : []));
  // one even grid, biggest topic first; the topic shows on each card instead of as its own section
  const certs = topics.flatMap((t) => certifications.filter((c) => c.topic === t));
  return (
    <div className={PAGE_FRAME}>
      <BackButton />
      <h1 className="text-3xl font-medium leading-tight tracking-tight text-fg">
        Proof of practice
      </h1>
      <p className="mt-3 text-sm text-muted">
        Courses and programs I finished. Click a certificate to view it.
      </p>

      <section aria-labelledby="certs-all" className="mt-12">
        <GroupHeading id="certs-all" label="Certificates" n={certs.length} />
        <CertGrid certs={certs} verified={verified} />
      </section>

      <section aria-labelledby="certs-badges" className="mt-12">
        <GroupHeading id="certs-badges" label="Google AI course badges" n={standalone.length} />
        {/* the same grainy tiles as the Stack page: badge grey until hover, then its own colours */}
        <ul aria-label="Badges" className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-4">
          {standalone.map((b) => (
            <li
              key={b.name}
              className="group relative isolate flex min-w-0 items-center gap-2.5 overflow-hidden rounded-card border border-border bg-card px-3 py-2.5 transition-colors duration-300 hover:border-border-hover hover:bg-hover"
            >
              <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-(--grain-panel) [background-image:var(--noise)] [background-size:220px_220px]" />
              <Image src={b.image} alt="" width={24} height={24} unoptimized className="h-6 w-6 flex-none object-contain opacity-70 grayscale transition-[filter,opacity] duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
              <span className="min-w-0 text-[13px] leading-snug text-muted transition-colors duration-300 group-hover:text-fg">{b.name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
