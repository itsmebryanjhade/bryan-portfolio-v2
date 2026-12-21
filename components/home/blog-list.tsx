import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/blog";
import { readingTime } from "@/lib/reading-time";

/**
 * Blog: the featured post as a big-type opener over its darkened black-and-white cover,
 * then the next posts as rows with their date and reading time, and a link to all `total` posts.
 * A small arrow slides in beside a title on hover.
 */
export function BlogList({ posts, total }: { posts: Post[]; total: number }) {
  const [lead, ...rest] = posts;
  if (!lead) return null;
  return (
    <div>
      {/* the featured post as a magazine opener: a big headline over its darkened cover. White text on
          purpose: it always sits on the dark photo, in either theme. */}
      <Link
        href={`/blog/${lead.slug}`}
        className="group relative block h-[280px] overflow-hidden rounded-card border border-border bg-panel transition-colors duration-200 hover:border-border-hover sm:h-[300px]"
      >
        <Image
          loading="eager"
          src={lead.image}
          alt={lead.imageAlt}
          fill
          sizes="(min-width: 768px) 704px, 100vw"
          className="scale-[1.02] object-cover brightness-[.55] grayscale transition-[filter,scale] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06] group-hover:brightness-[.6] group-hover:grayscale-[.6] motion-reduce:transition-none in-data-[theme=light]:brightness-105! in-data-[theme=light]:opacity-75"
        />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/0 from-20% to-black/95 in-data-[theme=light]:bg-[linear-gradient(90deg,var(--color-panel)_25%,color-mix(in_oklab,var(--color-panel)_80%,transparent)_55%,transparent_85%),linear-gradient(to_bottom,transparent_35%,var(--color-panel)_92%)]" />
        <span className="absolute inset-x-5 bottom-5 block sm:inset-x-7 sm:bottom-6">
          <span className="block mono-label text-white/60 in-data-[theme=light]:text-muted">
            Featured · {lead.date} · {readingTime(lead.slug)}
          </span>
          <span className="mt-3 block max-w-[520px] text-[28px] font-semibold leading-[1.05] tracking-[-0.035em] text-white in-data-[theme=light]:text-fg sm:text-[40px] sm:leading-[1.02]">
            {lead.title}
            <Arrow />
          </span>
          <span className="mt-2.5 line-clamp-2 block max-w-[500px] text-sm leading-6 text-white/70 in-data-[theme=light]:text-muted">
            {lead.summary}
          </span>
        </span>
      </Link>

      {rest.length > 0 && (
        <ol className="m-0 mt-4 list-none border-b border-border p-0">
          {rest.map((p) => (
            <li key={p.slug} className="border-t border-border">
              <Link
                href={`/blog/${p.slug}`}
                className="group flex items-baseline gap-6 py-3.5"
              >
                <span className="min-w-0 flex-1 truncate text-[15px] text-muted transition-colors duration-150 group-hover:text-fg">
                  {p.title}
                  <Arrow />
                </span>
                <span className="flex-none mono-label text-faint">
                  {p.date} · {readingTime(p.slug).replace(" read", "")}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
      <Link href="/blog" className="mt-4 inline-block mono-label text-muted transition-colors duration-150 hover:text-fg">
        Read all {total} posts →
      </Link>
    </div>
  );
}

/** Slides in beside a title while its link (a `group`) is hovered; decorative, so it takes no layout. */
function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="ml-2 inline-block -translate-x-1 text-faint opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
    >
      →
    </span>
  );
}
