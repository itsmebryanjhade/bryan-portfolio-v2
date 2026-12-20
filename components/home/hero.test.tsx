import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Hero } from "./hero";

afterEach(cleanup);

describe("Hero", () => {
  it("renders the name as h1", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1, name: "Bryan Jhade B. Ebuan" })).toBeInTheDocument();
  });

  it("lights the two key phrases of the short pitch", () => {
    render(<Hero />);
    for (const t of ["end to end", "shipping real products"]) {
      expect(screen.getByText(t)).toBeInTheDocument();
    }
  });

  it("states the role and links to the about page", () => {
    render(<Hero />);
    expect(screen.getByText("AI-Native Full-Stack Developer")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute("download");
    expect(screen.getByRole("link", { name: /more about me/i })).toHaveAttribute("href", "/about");
    expect(screen.queryByText(/HUMSS/)).toBeNull();
  });

  it("links every stack group to the full stack page", () => {
    render(<Hero />);
    const groups = within(screen.getByRole("list", { name: "Stack" })).getAllByRole("link");
    expect(groups).toHaveLength(5);
    for (const a of groups) expect(a).toHaveAttribute("href", "/stack");
  });
});
