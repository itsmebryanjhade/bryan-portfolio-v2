import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { ResumeButton } from "@/components/ui/resume-button";
import { StreakStatus, type Activity } from "./streak-status";
import { profile } from "@/content/profile";
import { NowStrip } from "./now-strip";
import { STACK_GROUPS, StackLogos } from "./stack-logos";

/**
 * Portrait "stage": a card of grainy light with the black-and-white cut-out figure standing in it.
 * The head breaks out over the top edge; hovering lifts the figure a hair, nothing more.
 */
function Stage({ activity }: { activity: Activity | null }) {
  return (
    <div className="group relative mx-auto h-[300px] w-[250px] sm:mx-0">
      <div className="absolute inset-x-0 bottom-0 top-14 overflow-hidden rounded-[22px] border border-border bg-card">
        {/* The hero's grainy light behind the figure, so the portrait and the right-now waves read as one
            lighting setup. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_38%,color-mix(in_oklab,var(--color-fg)_20%,transparent),transparent_72%)] opacity-80 [mask-image:var(--noise),linear-gradient(rgb(0_0_0/0.65),rgb(0_0_0/0.65))]"
        />
        {/* Light catching the card's top edge, like the lit name. */}
        <span aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-fg/40 to-transparent" />
        {/* A bare tag like [Role] and [Right now], on a soft scrim so it reads over the sweater. */}
        <span className="absolute inset-x-0 bottom-0 z-20 hidden bg-gradient-to-t from-bg/90 via-bg/50 to-transparent px-4 pb-3.5 pt-10 sm:block">
          <StreakStatus activity={activity} />
        </span>
      </div>
      {/* The figure sits above the card; clip only the sides and bottom so the head can break out. */}
      <div className="absolute inset-0 z-10 [clip-path:inset(-40px_1px_1px_1px_round_0_0_22px_22px)]">
        <Image
          src="/profile-cutout-v2.webp"
          alt="Portrait of Bryan Jhade"
          width={407}
          height={514}
          priority
          // Served as-is: a recompressed, downsized copy looked blurry.
          unoptimized
          className="absolute left-1/2 -top-1 h-[436px] w-auto max-w-none -translate-x-1/2 grayscale brightness-110 contrast-[1.05] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none"
        />
      </div>
    </div>
  );
}

/** `activity` is Bryan's GitHub streak and yearly total, fetched by the page; null shows the Manila clock. */
export function Hero({ activity = null }: { activity?: Activity | null }) {
  const given = profile.name.split(" ");
  const surname = given.pop();
  return (
    <section aria-label="Introduction">
      {/* Same layout on every screen: name on the left, portrait on the right. On phones the portrait card
          is the laptop one scaled down (so the head still breaks out), and the pitch runs full width below. */}
      <div className="grid grid-cols-[1fr_96px] items-center gap-x-3 min-[360px]:grid-cols-[1fr_116px] min-[400px]:grid-cols-[1fr_132px] sm:grid-cols-[1fr_250px] sm:grid-rows-[auto_auto] sm:gap-x-12">
        <div className="sm:self-end">
          <h1 className="rise [--d:0] font-sans text-[clamp(17px,5.4vw,30px)] font-semibold leading-[1.08] tracking-[-0.035em] whitespace-nowrap sm:text-[40px]">
            <span className="name-lit">{given.join(" ")} {surname}</span>
          </h1>
          <p className="rise [--d:1] mt-2 text-[14px] font-medium text-muted sm:mt-3 sm:text-[16px]">{profile.roleLine}</p>
          {/* phones only: the main ways to reach Bryan fill the space under the name, beside the portrait */}
          <div className="rise [--d:2] mt-4 flex items-center gap-2 sm:hidden">
            {[
              { label: "GitHub", href: profile.socials.find((x) => x.label === "GitHub")?.href, icon: <GitHubIcon /> },
              { label: "LinkedIn", href: profile.socials.find((x) => x.label === "LinkedIn")?.href, icon: <LinkedInIcon /> },
              { label: "Email", href: `mailto:${profile.email}`, icon: <Mail size={15} strokeWidth={1.6} aria-hidden="true" /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.label === "Email" ? {} : { target: "_blank", rel: "noreferrer" })}
                // a soft top-lit glass button, like the light on the portrait card edge
                className="relative isolate inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-border-hover bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-fg)_9%,transparent),color-mix(in_oklab,var(--color-fg)_2%,transparent))] text-fg/75 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--color-fg)_14%,transparent),0_6px_16px_-8px_rgb(0_0_0/0.8)] transition-[color,border-color,translate] duration-200 hover:-translate-y-px hover:border-fg/30 hover:text-fg active:translate-y-0 motion-reduce:transition-none"
              >
                <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-(--grain-panel) [background-image:var(--noise)] [background-size:220px_220px]" />
                {s.icon}
                <span className="sr-only">
                  {s.label}
                  {s.label !== "Email" && " (opens in a new tab)"}
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="rise [--d:1] sm:row-span-2">
          {/* the laptop card scaled down: 96px wide on the smallest phones, 116px from 360px, 132px from 400px (as big as the one-line name allows) */}
          <div className="h-[115px] w-[96px] min-[360px]:h-[139px] min-[360px]:w-[116px] min-[400px]:h-[158px] min-[400px]:w-[132px] sm:h-[300px] sm:w-[250px]">
            <div className="w-[250px] origin-top-left scale-[0.384] min-[360px]:scale-[0.464] min-[400px]:scale-[0.528] sm:scale-100">
              <Stage activity={activity} />
            </div>
          </div>
        </div>
        {/* the pitch and buttons run full width under the name and portrait on phones, under the name on laptops */}
        <div className="col-span-2 sm:col-span-1 sm:self-start">
          {/* A short pitch for first impressions; the full story lives on the About page. */}
          <p className="rise [--d:2] mt-6 max-w-[34rem] text-[15px] leading-7 text-muted">
            {profile.pitch.map((part, i) =>
              typeof part === "string" ? (
                <span key={i}>{part}</span>
              ) : (
                <span key={i} className="text-fg">
                  {part.lit}
                </span>
              ),
            )}
          </p>
          {/* a size smaller on phones: shorter resume button and smaller text */}
          <div className="rise [--d:3] mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 [&>a]:text-[13px] [&>a:first-child]:h-9 [&>a:first-child]:px-4 [&_svg]:size-3.5 sm:[&>a]:text-sm sm:[&>a:first-child]:h-10 sm:[&>a:first-child]:px-5 sm:[&_svg]:size-4">
            <ResumeButton />
            <Link
              href="/about"
              className="group/more inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-fg"
            >
              More about me
              <ArrowRight
                size={14}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/more:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
      </div>
      <div className="rise [--d:4]">
        <StackLogos groups={STACK_GROUPS} />
      </div>
      {/* The line opens the right-now card, so the card and its light read as one piece. */}
      <div className="rise [--d:5] mt-8 border-t border-border">
        <NowStrip />
      </div>
    </section>
  );
}
