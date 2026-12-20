import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GithubActivity } from "./github-activity";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("GithubActivity", () => {
  it("renders only the fallback link when data is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    const { container } = render(await GithubActivity());
    const link = screen.getByRole("link", { name: /View activity on GitHub/ });
    expect(link).toHaveAttribute("href", "https://github.com/itsmebryanjhade");
    expect(link).toHaveAttribute("rel", "noreferrer");
    expect(container.querySelector("[data-testid='contrib-grid']")).toBeNull();
  });

  it("renders grid and hidden summary with data", async () => {
    const body = { total: { lastYear: 12 }, contributions: [
      { date: "2025-11-16", count: 0, level: 0 },
      { date: "2025-11-17", count: 5, level: 3 },
    ] };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status: 200 })));
    const { container } = render(await GithubActivity());
    expect(screen.getByText("12 contributions in the last year")).toHaveClass("sr-only");
    const grid = container.querySelector("[data-testid='contrib-grid']");
    expect(grid?.closest("[aria-hidden='true']")).not.toBeNull();
    expect(grid?.querySelectorAll("[data-level]")).toHaveLength(2);
  });

  it("draws the year as one light SVG: one shape per level, not one element per day", async () => {
    const body = { total: { lastYear: 9 }, contributions: [
      { date: "2025-11-16", count: 0, level: 0 },
      { date: "2025-11-17", count: 5, level: 3 },
      { date: "2025-11-18", count: 4, level: 3 },
    ] };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status: 200 })));
    const { container } = render(await GithubActivity());
    const grid = container.querySelector("[data-testid='contrib-grid']");
    expect(grid?.tagName.toLowerCase()).toBe("svg");
    const level3 = grid?.querySelectorAll("path[data-level='3']");
    expect(level3).toHaveLength(1);
    // two days at level 3, so two cells in that one shape
    expect(level3?.[0].getAttribute("d")?.match(/M/g)).toHaveLength(2);
  });

  it("starts at the week of the first contribution and keeps the rest of the year as empty slots still to come", async () => {
    // three weeks from a Sunday; nothing until the third week
    const contributions = Array.from({ length: 21 }, (_, i) => ({
      date: new Date(Date.UTC(2025, 10, 16 + i)).toISOString().slice(0, 10),
      count: i >= 15 ? 2 : 0,
      level: i >= 15 ? 2 : 0,
    }));
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ total: { lastYear: 12 }, contributions }), { status: 200 })));
    const { container } = render(await GithubActivity());
    const grid = container.querySelector("[data-testid='contrib-grid']");
    // the full three weeks wide: one week of days, then two weeks of empty slots
    expect(grid?.getAttribute("viewBox")).toBe("0 0 27 67");
    expect(grid?.querySelector("path[data-level='0']")?.getAttribute("d")?.match(/M/g)).toHaveLength(1);
    expect(grid?.querySelector("path[data-future]")?.getAttribute("d")?.match(/M/g)).toHaveLength(14);
    expect(screen.getByText("Since Nov 2025")).toBeInTheDocument();
    expect(screen.getByText("Still building →")).toBeInTheDocument();
  });

  it("starts from July 2026 when there is activity since then, leaving out the odd days before", async () => {
    const day = (date: string, level: number) => ({ date, count: level, level });
    const contributions = [day("2026-06-28", 0), day("2026-06-29", 3), day("2026-06-30", 0), day("2026-07-01", 0), day("2026-07-02", 0), day("2026-07-03", 0), day("2026-07-04", 0),
      day("2026-07-05", 0), day("2026-07-06", 0), day("2026-07-07", 2), day("2026-07-08", 0), day("2026-07-09", 0), day("2026-07-10", 0), day("2026-07-11", 0)];
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ total: { lastYear: 5 }, contributions }), { status: 200 })));
    const { container } = render(await GithubActivity());
    const grid = container.querySelector("[data-testid='contrib-grid']");
    // the June 29 day is left out: only one level-3 shape would hold it
    expect(grid?.querySelector("path[data-level='3']")).toBeNull();
    expect(grid?.querySelectorAll("path[data-level='2']")).toHaveLength(1);
    expect(screen.getByText("Learning as I go")).toBeInTheDocument();
  });
});
