import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

import { posts } from "@/content/blog";
import { experience } from "@/content/experience";
import { BlogList } from "./blog-list";
import { ExperienceList } from "./experience-list";

afterEach(cleanup);

it("shows each role's first point and opens the rest with '+ N more'", () => {
  render(<ExperienceList items={experience} />);
  expect(screen.getByRole("link", { name: /^SanX/ })).toHaveAttribute("href", "https://www.sanx.dev");
  expect(screen.getByRole("link", { name: /^FlyRank AI/ })).toHaveAttribute("target", "_blank");
  expect(screen.getByRole("heading", { name: /^Frontend Engineer \/ UI\/UX Designer.*SanX.*current/ })).toBeInTheDocument();
  expect(screen.getByText(/design user interfaces and build responsive front ends/i)).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /^AI Engineering Intern.*FlyRank AI.*Remote.*current/ })).toBeInTheDocument();
  expect(screen.getAllByText("(current)")).toHaveLength(2);
  const more = screen.getAllByRole("button", { name: "+ 3 more" })[0];
  expect(more).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(more);
  expect(more).toHaveAttribute("aria-expanded", "true");
  expect(more).toHaveTextContent("Show less");
  expect(screen.getAllByRole("link", { name: "Case study →" }).map((a) => a.getAttribute("href"))).toEqual(["/projects/pondopath", "/projects/osc-halalan-2026"]);
  expect(screen.queryByText(/froze/i)).toBeNull();
  expect(screen.queryByText(/odizee/i)).toBeNull();
});

it("blog: the newest post as a cover card, the next as rows with date and reading time", () => {
  render(<BlogList posts={posts.slice(0, 3)} total={posts.length} />);
  const links = screen.getAllByRole("link");
  expect(links).toHaveLength(4);
  expect(links[0]).toHaveAttribute("href", `/blog/${posts[0].slug}`);
  expect(screen.getByRole("link", { name: `Read all ${posts.length} posts →` })).toHaveAttribute("href", "/blog");
  expect(links[0]).toHaveTextContent(posts[0].title);
  expect(links[0]).toHaveTextContent(/min read/);
  expect(screen.getByRole("img", { name: posts[0].imageAlt })).toBeInTheDocument();
  expect(links[0]).toHaveTextContent(posts[0].date);
  expect(links[1]).toHaveTextContent(posts[1].title);
  expect(links[1]).toHaveTextContent(`${posts[1].date} · `);
  expect(links[1]).toHaveTextContent(/\d+ min$/);
});

it("reading time rounds to whole minutes, never below one", async () => {
  const { minutesFor } = await import("@/lib/reading-time");
  expect(minutesFor("word ".repeat(450))).toBe(2);
  expect(minutesFor("short")).toBe(1);
});

it("certifications: resting on a row swaps that certificate with the one in front; rows never link to PDFs", async () => {
  vi.useFakeTimers();
  const { getFeaturedCertifications } = await import("@/lib/content");
  const { CertShowcase } = await import("./cert-showcase");
  const certs = getFeaturedCertifications();
  render(<CertShowcase certs={certs} more={10} />);
  const shows = (slot: number) => within(screen.getByTestId(`cert-slot-${slot}`)).getByRole("img").getAttribute("alt");
  const front = certs.length - 1;
  // the first certificate starts in front, the rest behind it
  expect(shows(front)).toBe(certs[0].imageAlt);
  expect(shows(front - 1)).toBe(certs[1].imageAlt);
  expect(screen.getAllByRole("link")).toHaveLength(1);
  const rows = screen.getAllByRole("listitem");
  expect(rows[0]).toHaveAttribute("aria-current", "true");
  // black-and-white until the list is touched; then the front certificate takes its color
  const tone = (slot: number) => screen.getByTestId(`cert-slot-${slot}`).firstElementChild?.getAttribute("data-color");
  expect(tone(front)).toBe("false");
  fireEvent.mouseEnter(rows[0].parentElement!);
  expect(tone(front)).toBe("true");
  expect(tone(front - 1)).toBe("false");

  fireEvent.mouseEnter(rows[1]);
  expect(shows(front)).toBe(certs[0].imageAlt); // waits for the cursor to rest
  act(() => vi.advanceTimersByTime(200));
  expect(shows(front)).toBe(certs[1].imageAlt);
  expect(shows(front - 1)).toBe(certs[0].imageAlt); // the old front took its place
  expect(rows[1]).toHaveAttribute("aria-current", "true");
  expect(screen.getByRole("link", { name: `See all ${certs.length + 10} credentials →` })).toHaveAttribute("href", "/certifications");
  fireEvent.mouseLeave(rows[0].parentElement!);
  expect(tone(front)).toBe("false");
  vi.useRealTimers();
});

it("every stack tool gets an icon tile; learning tools are marked", async () => {
  const { stack } = await import("@/content/stack");
  const { ToolTile } = await import("@/components/ui/tool-tile");
  const { container } = render(
    <ul>
      {stack.map((s) => (
        <ToolTile key={s.name} item={s} />
      ))}
    </ul>,
  );
  const tiles = container.querySelectorAll("li");
  expect(tiles).toHaveLength(stack.length);
  tiles.forEach((li) => expect(li.querySelector("svg")).not.toBeNull());
  expect(container.querySelectorAll("[data-learning]").length).toBe(stack.filter((s) => s.learning).length);
});
