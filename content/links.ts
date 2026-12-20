import type { ListItem } from "./types";

/** The community I run, shown as its own card above the links. */
export const community = {
  name: "./play",
  tagline: "build. create. ship.",
  blurb: "A home for programmers, AI creators and clippers who learn, build and grow together.",
  href: "https://discord.gg/CKjCkv25X",
  banner: "/images/play-banner.svg",
};

export const links: ListItem[] = [
  { name: "GitHub", category: "Profiles", href: "https://github.com/itsmebryanjhade", note: "@itsmebryanjhade" },
  { name: "LinkedIn", category: "Profiles", href: "https://www.linkedin.com/in/bryan-jhade-bugauisan-ebuan-b7b709441", note: "Bryan Jhade B. Ebuan" },
  { name: "Instagram", category: "Elsewhere", href: "https://www.instagram.com/itsmebryanjhade", note: "@itsmebryanjhade" },
  { name: "Facebook", category: "Elsewhere", href: "https://www.facebook.com/bryanjhade.ebuan.5", note: "Bryan Jhade Ebuan" },
  { name: "Discord", category: "Elsewhere", copy: "itsmebryanjhade", note: "itsmebryanjhade" },
  { name: "Email", category: "Contact", href: "mailto:bryanjhade.e@gmail.com", note: "bryanjhade.e@gmail.com" },
];
