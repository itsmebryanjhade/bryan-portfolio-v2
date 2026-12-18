import { GithubActivity } from "@/components/home/github-activity";
import { Hero } from "@/components/home/hero";
import Link from "next/link";
import { AppShelf } from "@/components/home/app-shelf";
import { homeCards as featured } from "@/content/standouts";
import { BlogList } from "@/components/home/blog-list";
import { ExperienceList } from "@/components/home/experience-list";
import { StackRows } from "@/components/home/stack-rows";
import { posts } from "@/content/blog";
import { experience } from "@/content/experience";
import { CertShowcase } from "@/components/home/cert-showcase";
import { SectionHeader } from "@/components/ui/section-header";
import { getCredentialCount, getFeaturedCertifications } from "@/lib/content";
import { PAGE_FRAME } from "@/components/ui/page-frame";
import { Reveal } from "@/components/ui/reveal";
import { fetchContributions, streaks } from "@/lib/github";
import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { SITE_URL } from "@/lib/site";

/** Blog posts on the home page: the first is highlighted with its cover. */
const HOME_POSTS = ["wrong-strand-right-direction", "i-started-with-a-chat-window", "my-first-hackathon-solo"];
const homePosts = HOME_POSTS.map((slug) => posts.find((p) => p.slug === slug)).filter((p) => p !== undefined);

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Tells search engines who this site is about, so a name search can match it. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  alternateName: ["Bryan Jhade Ebuan", "Bryan Jhade Bugauisan-Ebuan"],
  url: SITE_URL,
  jobTitle: profile.roleLine,
  email: `mailto:${profile.email}`,
  sameAs: profile.socials.map((s) => s.href),
  affiliation: profile.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  address: { "@type": "PostalAddress", addressCountry: "PH" },
};

/** The site name Google can show above results instead of the domain. */
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Bryan Jhade",
  alternateName: profile.name,
  url: `${SITE_URL}/`,
  author: { "@id": `${SITE_URL}/#person` },
};

export default async function Home() {
  // Same cached request as the GitHub section below, so this adds no extra fetch.
  const contributions = await fetchContributions();
  const activity = contributions ? { total: contributions.total, ...streaks(contributions.days) } : null;
  return (
    <div className={`${PAGE_FRAME} space-y-20`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([websiteJsonLd, personJsonLd]).replace(/</g, "\\u003c") }} />
      {/* no-enter: the hero builds up piece by piece itself (.rise), instead of arriving as one block. */}
      <div className="no-enter space-y-6">
        <Hero activity={activity} />
      </div>

      <Reveal>
        <section aria-labelledby="home-projects">
          <SectionHeader id="home-projects" title="Selected work" count={featured.length} />
          <AppShelf items={featured} />
          <div className="mt-8 flex justify-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 rounded-pill border border-border px-4 py-2 text-sm text-muted transition-colors duration-150 hover:border-border-hover hover:text-fg"
            >
              Show more projects

            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="home-experience">
          <SectionHeader id="home-experience" title="Experience" count={experience.length} />
          <ExperienceList items={experience} />
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="home-stack">
          <SectionHeader id="home-stack" title="Stack" />
          <StackRows />
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="home-certs">
          <SectionHeader id="home-certs" title="Certifications" count={getCredentialCount()} />
          <CertShowcase certs={getFeaturedCertifications()} more={getCredentialCount() - getFeaturedCertifications().length} />
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="home-blog">
          <SectionHeader id="home-blog" title="Blog" count={posts.length} />
          <BlogList posts={homePosts} />
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="home-github">
          <SectionHeader id="home-github" title="GitHub" />
          <GithubActivity />
        </section>
      </Reveal>
    </div>
  );
}
