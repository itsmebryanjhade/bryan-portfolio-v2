import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { postModules, posts } from "@/content/blog";
import { PAGE_FRAME } from "@/components/ui/page-frame";
import { BackButton } from "@/components/ui/back-button";
import { readingTime } from "@/lib/reading-time";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, images: [{ url: post.image, alt: post.imageAlt }] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const load = postModules[slug];
  if (!load) notFound();
  const { default: Post } = await load();
  return (
    <article className={PAGE_FRAME}>
      <BackButton href="/blog" label="Blog" />
      <p className="mono-label text-faint">
        {post.date} · {readingTime(post.slug)}
      </p>
      <h1 className="mt-3 text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-fg sm:text-[40px]">{post.title}</h1>
      {/* Black and white like the blog grid; hover (or a tap, via TouchMotion) brings the colour back. */}
      <div className="group mt-8 overflow-hidden rounded-card border border-border">
        <Image
          src={post.image}
          alt={post.imageAlt}
          width={1600}
          height={900}
          loading="eager"
          sizes="(min-width: 640px) 608px, calc(100vw - 40px)"
          className="block aspect-video w-full object-cover object-center brightness-[.85] grayscale transition-[filter] duration-700 group-hover:brightness-100 group-hover:grayscale-0 motion-reduce:transition-none"
        />
      </div>
      <div className="mt-10 space-y-5 text-[15px] leading-8 text-muted [&_h2]:pt-6 [&_h2]:text-[22px] [&_h2]:font-semibold [&_h2]:tracking-[-0.025em] [&_h2]:text-fg [&_strong]:text-fg">
        <Post />
      </div>
    </article>
  );
}
