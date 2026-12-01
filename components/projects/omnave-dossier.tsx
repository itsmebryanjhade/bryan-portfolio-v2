"use client";

import Image from "next/image";
import { useState } from "react";
import { Part } from "./part";

const screens = [
  {
    label: "Home",
    image: "/images/projects/omnave-home.jpg",
    alt: "Omnave home: cards ready to review, study actions this week and a streak",
    caption: "See what's ready to review, your week and your streak, all saved on this device.",
  },
  {
    label: "Write a note",
    image: "/images/projects/omnave-note.jpg",
    alt: "A note open in Omnave's editor with study tools beside it",
    caption: "Write or import notes. Lines like \"Term :: Definition\" are ready to become cards.",
  },
  {
    label: "Make flashcards",
    image: "/images/projects/omnave-flashcards.jpg",
    alt: "Omnave turning three note lines into flashcards to review before creating the set",
    caption: "Turn the note into flashcards for free, or with AI. Nothing is created until you press Create.",
  },
] as const;

/**
 * Omnave's study flow: pick a step on the left, see that screen in a browser window on the
 * site's dot-grid stage.
 */
export function OmnaveDossier() {
  const [selected, setSelected] = useState(0);
  const screen = screens[selected];

  return (
    <Part id="omnave-flow-title" title="The flow">
      <div className="grid gap-6 md:grid-cols-[180px_1fr]">
        <div role="group" aria-label="Explore Omnave screens" className="flex flex-col gap-2">
          {screens.map((item, index) => (
            <button
              type="button"
              key={item.label}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
              className="group/step flex min-h-12 items-center gap-3 rounded-card border border-border bg-card px-4 text-left text-sm text-muted transition-colors duration-150 hover:border-border-hover hover:text-fg aria-pressed:border-border-hover aria-pressed:bg-hover aria-pressed:text-fg"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 flex-none rounded-full bg-border-hover transition-colors duration-150 group-aria-pressed/step:bg-fg"
              />
              <span>{item.label}</span>
            </button>
          ))}
          <p className="mt-3 text-sm leading-6 text-muted" aria-live="polite">
            {screen.caption}
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-[22px] border border-border bg-card px-5 pt-6 sm:px-7 sm:pt-7">
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(color-mix(in_oklab,var(--color-fg)_20%,transparent)_1px,transparent_1.2px)] bg-[length:12px_12px] [mask-image:linear-gradient(to_bottom,#000,transparent_80%)]"
          />
          {/* A browser window, open at the bottom, standing on the stage. */}
          <div className="relative overflow-hidden rounded-t-[12px] border border-b-0 border-border-hover bg-panel transition-[translate] duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none">
            <div aria-hidden="true" className="flex h-6 items-center gap-1.5 border-b border-border px-3">
              <span className="h-1.5 w-1.5 rounded-full bg-border-hover" />
              <span className="h-1.5 w-1.5 rounded-full bg-border-hover" />
              <span className="h-1.5 w-1.5 rounded-full bg-border-hover" />
            </div>
            <div className="relative aspect-[16/10]">
              <Image key={screen.image} src={screen.image} alt={screen.alt} fill sizes="(min-width: 768px) 460px, 90vw" className="object-cover object-top" />
            </div>
          </div>
        </div>
      </div>
    </Part>
  );
}
