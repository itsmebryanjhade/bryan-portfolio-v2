import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/content/blog";
import { readingTime } from "@/lib/reading-time";

/**
 * The blog as a grid of covers: the image (dimmed black-and-white until hover), then the date, title
 * and reading time. The first post is the featured one.
 */
export function PostGrid({ posts }: { posts: Post[] }) {
  return (
    <ul aria-label="Posts" className="m-0 grid list-none grid-cols-2 gap-x-3 gap-y-7 p-0 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3">
      {posts.map((p, i) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}`} className="group block">
            <span className="relative block aspect-[16/10] overflow-hidden rounded-card border border-border bg-panel transition-colors duration-200 group-hover:border-border-hover">
              <Image
                loading="eager"
                src={p.image}
                alt={p.imageAlt}
                fill
                sizes="(min-width: 768px) 230px, 50vw"
                className="object-cover object-center brightness-[.85] grayscale transition-[filter,transform,translate,scale,rotate] duration-700 group-hover:scale-[1.03] group-hover:brightness-100 group-hover:grayscale-0 motion-reduce:transition-none"
              />
            </span>
            <span className="mono-label mt-3 block text-faint sm:mt-4">
              {p.date}
              {i === 0 && " · Featured"}
            </span>
            <span className="mt-1.5 block text-[13.5px] font-semibold leading-snug tracking-[-0.01em] text-fg sm:mt-2 sm:text-[16px]">{p.title}</span>
            <span className="mono-label mt-2 block text-faint transition-colors duration-200 group-hover:text-muted sm:mt-2.5">
              {readingTime(p.slug)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
