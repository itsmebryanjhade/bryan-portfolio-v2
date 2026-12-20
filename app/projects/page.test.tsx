import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

import ProjectsPage from "./page";

afterEach(cleanup);

it("shows the three standouts as poster banners, then lists the rest", () => {
  render(<ProjectsPage />);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  const standouts = screen.getByRole("region", { name: "Standouts" });
  // the count, not the Halalan poster's number (posters are aria-hidden)
  expect(within(standouts).getAllByText("03").filter((el) => !el.closest("[aria-hidden]"))).toHaveLength(1);
  for (const name of ["Omnave", "PondoPath", "OSC Halalan 2025"]) {
    expect(within(standouts).getByRole("heading", { name })).toBeInTheDocument();
  }
  // each banner carries its Home poster; the posters stay decorative
  expect(within(standouts).getByText("800+").closest("[aria-hidden]")).not.toBeNull();
  const solo = screen.getByRole("region", { name: "Solo builds" });
  expect(within(solo).queryByText("PondoPath")).toBeNull();
  // Throwback PH was a group project, but Bryan built the whole system, so it's a solo build.
  for (const name of [/kisap/i, /framori/i, /throwback ph/i, /wholeturn/i]) {
    expect(within(solo).getByRole("link", { name })).toBeInTheDocument();
  }
  expect(within(solo).getAllByText("School project")).toHaveLength(2);
  // Tapik was a team hackathon entry (Bryan built the whole app), so its card sits under Team builds.
  const team = screen.getByRole("region", { name: "Team builds" });
  expect(within(team).getByText("01")).toBeInTheDocument();
  expect(within(team).getByRole("link", { name: "Tapik: project details" })).toHaveAttribute("href", "/projects/tapik");
  expect(within(team).getByRole("link", { name: /open/i })).toHaveAttribute("href", "https://tapik.sanx.dev/");
  expect(within(solo).queryByRole("link", { name: /tapik/i })).toBeNull();
});

it("opens every project on its own page first, not in a new tab", () => {
  render(<ProjectsPage />);
  const kisap = screen.getByRole("link", { name: /kisap/i });
  expect(kisap).toHaveAttribute("href", "/projects/kisap");
  expect(kisap).not.toHaveAttribute("target");
});

it("links each banner to its page, and its text links to the live site and case study", () => {
  render(<ProjectsPage />);
  const standouts = screen.getByRole("region", { name: "Standouts" });
  expect(within(standouts).getByRole("link", { name: "PondoPath: project details" })).toHaveAttribute("href", "/projects/pondopath");
  const web = within(standouts).getAllByRole("link", { name: /open/i });
  expect(web.map((a) => a.getAttribute("target"))).toEqual(["_blank", "_blank"]);
  // Halalan has no live site, only the case study
  expect(within(standouts).getAllByRole("link", { name: /case study|read/i }).map((a) => a.getAttribute("href"))).toEqual([
    "/projects/omnave",
    "/projects/pondopath",
    "/projects/osc-halalan-2026",
  ]);
});

it("shows every solo build with its own screenshot", () => {
  render(<ProjectsPage />);
  const solo = screen.getByRole("region", { name: "Solo builds" });
  expect(within(solo).getAllByRole("img").map((img) => img.getAttribute("src"))).toEqual([
    "/images/projects/throwback-ph-preview.png",
    "/images/projects/wholeturn-preview.png",
    "/images/projects/kisap-preview-v2.png",
    "/images/projects/framori-preview-v2.png",
  ]);
});
