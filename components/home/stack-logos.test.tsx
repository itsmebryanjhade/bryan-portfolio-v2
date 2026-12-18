import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { StackLogos } from "./stack-logos";

afterEach(cleanup);

it("names every tool, and shows a wordmark for one with no logo", () => {
  render(
    <StackLogos
      groups={[{ label: "AI workflow", items: [{ slug: "t3", title: "T3 Code", mark: "T3" }, { slug: "v0", title: "v0", path: "M0 0" }] }]}
    />,
  );
  expect(screen.getByRole("img", { name: "T3 Code" })).toHaveTextContent("T3");
  expect(screen.getByRole("img", { name: "v0" })).toBeInTheDocument();
  expect(screen.getByText("AI workflow")).toBeInTheDocument();
});
