import type { PosterData } from "@/content/types";
import { Logo } from "./app-shelf";

// Lettering printed on the posters: a size down from the page's mono-label, since it is part of the objects.
const MONO = "font-mono text-[9px] uppercase tracking-[0.12em]";

function Face({ poster, logo, n }: { poster: PosterData; logo?: string; n: number }) {
  const { kind, text, note } = poster;
  const num = <span className={`${MONO} absolute right-3.5 top-3.5`}>{String(n).padStart(2, "0")}</span>;
  // Grey until the card is picked, then the app's own colours.
  const mark = (where: string) =>
    logo && (
    <span className={`absolute ${where} h-[26px] w-[26px] rounded-[7px] bg-white p-[3px] grayscale transition-[filter] duration-500 group-data-[on]:grayscale-0 in-[.lit:hover]:grayscale-0`}>
      <Logo logo={logo} className="h-full w-full" />
    </span>
  );
  if (kind === "serif") {
    return (
      <>
        {mark("left-3.5 top-3.5")}
        {num}
        <span className="absolute -left-2.5 top-[70px] whitespace-nowrap font-serif text-[84px] italic leading-none tracking-[-0.05em]">{text}</span>
        <span className={`${MONO} absolute left-4 top-40 opacity-80`}>{note}</span>
      </>
    );
  }
  if (kind === "side") {
    return (
      <>
        {mark("right-3.5 top-3.5")}
        <span className={`${MONO} absolute left-4 top-4 opacity-80`}>{note}</span>
        <span className="absolute -left-1.5 top-[38px] whitespace-nowrap text-[92px] font-extrabold leading-[0.8] tracking-[-0.06em]">{text}</span>
      </>
    );
  }
  const short = text.length <= 2;
  return (
    <>
      {num}
      <span className={`absolute right-2.5 font-extrabold leading-[0.9] ${short ? "top-10 text-[118px] tracking-[-0.08em]" : "top-14 text-[56px] tracking-[-0.06em]"}`}>{text}</span>
      <span className={`${MONO} absolute right-3.5 max-w-[120px] text-right leading-[1.5] opacity-80 ${short ? "top-[150px]" : "top-[122px]"}`}>{note}</span>
      {mark("left-3.5 top-3.5")}
    </>
  );
}

/** A poster card's face plus paper grain. Shared by Home's pile and open view and the Projects page; the parent sets size, `tone` background and text colour. */
export function Poster({ poster, logo, n }: { poster: PosterData; logo?: string; n: number }) {
  return (
    <>
      <Face poster={poster} logo={logo} n={n} />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${poster.dark ? "opacity-[0.12] mix-blend-overlay [background-image:var(--noise)]" : "poster-ink opacity-[0.16] mix-blend-multiply"}`}
      />
    </>
  );
}
