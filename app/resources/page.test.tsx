import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ResourcesPage from "./page";

afterEach(cleanup);

describe("resources page", () => {
  it("groups resources with a reason under each name", () => {
    render(<ResourcesPage />);
    expect(screen.getByRole("heading", { level: 1, name: "My Learning Shelf" })).toBeInTheDocument();
    for (const g of ["Courses", "Watch", "Read", "Skills & repos"]) {
      expect(screen.getByRole("region", { name: g })).toBeInTheDocument();
    }
    const google = within(screen.getByRole("region", { name: "Courses" })).getByRole("link", { name: /google ai/i });
    expect(google).toHaveAttribute("href", "https://www.coursera.org/professional-certificates/google-ai");
    expect(google).toHaveAttribute("target", "_blank");
    expect(screen.queryByText(/cs50/i)).toBeNull();
    expect(google).toHaveTextContent("Completed · coursera.org");
    expect(screen.getByRole("link", { name: /superpowers/i })).toHaveAttribute("href", "https://github.com/obra/superpowers");
    expect(screen.getByText("Agent skills for planning, implementation, debugging and review.")).toBeInTheDocument();
    expect(screen.queryByText("Resources coming soon")).toBeNull();
  });

  it("ends with SanX Academy as coming soon, linking to its preview", () => {
    render(<ResourcesPage />);
    const card = within(screen.getByRole("region", { name: "Coming soon" })).getByRole("link", { name: /sanx academy/i });
    expect(card).toHaveAttribute("href", "https://sanx-academy-web.vercel.app/");
    expect(card).toHaveAttribute("target", "_blank");
    expect(screen.getAllByRole("heading", { level: 2 }).at(-1)).toHaveTextContent("Coming soon");
  });
});
