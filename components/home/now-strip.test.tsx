import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { NowStrip } from "./now-strip";

afterEach(cleanup);

const FLYRANK = "https://www.linkedin.com/company/flyrank/posts/?feedView=all";

it("says what Bryan builds and learns, and both his roles", () => {
  render(<NowStrip />);
  const nav = screen.getByRole("navigation", { name: "Right now" });
  expect(nav).toHaveTextContent(/Building SanX Academy[^,]*,\s*learning backend AI at FlyRank[^.]*\./);
  const links = within(nav).getAllByRole("link");
  expect(links.map((a) => a.getAttribute("href"))).toEqual(["https://www.sanx.dev", "/stack", FLYRANK, "https://www.sanx.dev/about", FLYRANK]);
  expect(links[3]).toHaveTextContent(/UI\/UX · SanX/);
  expect(links[3]).toHaveAttribute("target", "_blank");
  expect(links[4]).toHaveTextContent(/AI Engineering Intern · FlyRank/);
});
