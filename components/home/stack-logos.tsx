import Link from "next/link";
import {
  siClaude,
  siFastapi,
  siGooglegemini,
  siNextdotjs,
  siOpenrouter,
  siPostgresql,
  siPwa,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siV0,
  siVercel,
  siVitest,
  type SimpleIcon,
} from "simple-icons";

export type StackItem = { slug: string; title: string; path?: string; mark?: string };
export type StackGroup = { label: string; items: StackItem[] };

// Each tool as its logo, or a short wordmark when the icon set has none.
const STACK: { label: string; tools: [SimpleIcon | string, string][] }[] = [
  { label: "Interface", tools: [[siNextdotjs, "Next.js"], [siReact, "React"], [siTypescript, "TypeScript"], [siTailwindcss, "Tailwind CSS"]] },
  { label: "AI models", tools: [[siGooglegemini, "Gemini"], [siClaude, "Claude"], [siOpenrouter, "OpenRouter"]] },
  { label: "Backend", tools: [[siPython, "Python"], [siFastapi, "FastAPI"], [siSupabase, "Supabase"], [siPostgresql, "PostgreSQL"]] },
  { label: "Shipping", tools: [[siVitest, "Vitest"], [siPwa, "PWA"], [siVercel, "Vercel"]] },
  { label: "AI workflow", tools: [["T3", "T3 Code"], [siV0, "v0"]] },
];

/** The everyday stack: the hero's logo row and the top of the Stack page. */
export const STACK_GROUPS: StackGroup[] = STACK.map((g) => ({
  label: g.label,
  items: g.tools.map(([icon, title]) =>
    typeof icon === "string" ? { slug: title, title, mark: icon } : { slug: icon.slug, title, path: icon.path },
  ),
}));

/**
 * The everyday stack as bare logos in labelled groups, resting a little dim. Hovering one brings it
 * to full white with a faint glow and wakes its group label, while the rest fade back. CSS only.
 * A tool with no logo in the icon set shows a short wordmark (`mark`) instead. Each group links to the full stack page.
 */
function Logo({ it }: { it: StackGroup["items"][number] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-label={it.title}
      className="h-5 w-5 fill-current text-fg opacity-55 transition-[opacity,transform,filter] duration-300 ease-out group-hover/stack:opacity-30 hover:opacity-100! hover:-translate-y-px hover:[filter:drop-shadow(0_0_6px_rgb(255_255_255/0.35))] motion-reduce:transition-none"
    >
      <title>{it.title}</title>
      {it.path ? (
        <path d={it.path} />
      ) : (
        <text x="12" y="17" textAnchor="middle" className="font-sans text-[13px] font-bold tracking-[-0.04em]">
          {it.mark}
        </text>
      )}
    </svg>
  );
}

export function StackLogos({ groups }: { groups: StackGroup[] }) {
  const all = groups.flatMap((g) => g.items);
  return (
    <>
      {/* phones: every tool in one slow loop that fades in and out at the edges; the row opens the Stack page.
          Two copies make the loop seamless; holding a finger on it pauses it, and reduced motion keeps it still. */}
      <Link
        href="/stack"
        aria-label="Stack: see every tool"
        className="mt-10 block overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_14%,#000_86%,transparent)] sm:hidden"
      >
        <span className="flex w-max animate-[stack-loop_40s_linear_infinite] active:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <span key={copy} aria-hidden="true" className="flex items-center gap-7 pr-7">
              {all.map((it) => (
                <Logo key={it.slug} it={it} />
              ))}
            </span>
          ))}
        </span>
      </Link>
      <ul aria-label="Stack" className="group/stack m-0 mt-12 hidden list-none flex-wrap gap-x-7 gap-y-5 p-0 sm:flex sm:justify-between">
        {groups.map((g) => (
          <li key={g.label} className="group/g">
            <Link href="/stack" className="block rounded-sm">
              <span className="block mono-label text-faint transition-colors duration-300 group-hover/g:text-muted">
                {g.label}
              </span>
              <span className="mt-3 flex items-center gap-3">
                {g.items.map((it) => (
                  <Logo key={it.slug} it={it} />
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
