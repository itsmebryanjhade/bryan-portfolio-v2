import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

import { getProject } from "@/lib/content";
import { ShelfCard, type ShelfItem } from "./app-shelf";

afterEach(cleanup);

const items: ShelfItem[] = [
  {
    project: getProject("omnave")!,
    meta: "Live beta",
    blurb: "b",
    gradient: "red",
    rgb: [0, 0, 0],
    poster: { kind: "number", text: "1", note: "n", tone: "#fff" },
    logo: "/images/logos/omnave.png",
    actions: [{ kind: "play-soon" }, { kind: "web", href: "https://omnave.vercel.app/" }],
  },
  {
    project: getProject("pondopath")!,
    meta: "Live",
    blurb: "b",
    gradient: "green",
    rgb: [0, 0, 0],
    poster: { kind: "number", text: "1", note: "n", tone: "#fff" },
    logo: "/images/logos/pondopath-mark.png",
    actions: [{ kind: "web", href: "https://pondopath.sanx.dev/" }],
  },
  {
    project: getProject("osc-halalan-2026")!,
    meta: "Case study",
    blurb: "b",
    gradient: "blue",
    rgb: [0, 0, 0],
    poster: { kind: "number", text: "1", note: "n", tone: "#fff" },
    logo: "halalan",
    actions: [{ kind: "case", href: "/projects/osc-halalan-2026" }],
  },
];

it("gives Omnave a Google Play 'soon' badge (not a link) and a web badge", () => {
  render(<ShelfCard item={items[0]} front />);
  expect(screen.getByText("Google Play").closest("a")).toBeNull();
  expect(screen.getByText("Soon")).toBeInTheDocument();
  const web = screen.getByRole("link", { name: /open on the web/i });
  expect(web).toHaveAttribute("href", "https://omnave.vercel.app/");
  expect(web).toHaveAttribute("target", "_blank");
});

it("links Halalan to its case study on this site", () => {
  render(<ShelfCard item={items[2]} front />);
  expect(screen.getByRole("link", { name: /read the case study/i })).toHaveAttribute("href", "/projects/osc-halalan-2026");
});

it("opens the project page from the card, while the web badge still opens the live site", () => {
  render(<ShelfCard item={items[1]} front />);
  expect(screen.getByRole("link", { name: /pondopath: project details/i })).toHaveAttribute("href", "/projects/pondopath");
  const web = screen.getByRole("link", { name: /the web/i });
  expect(web).toHaveAttribute("href", "https://pondopath.sanx.dev/");
  expect(web).toHaveAttribute("target", "_blank");
});
