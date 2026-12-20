import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

import { homeCards } from "@/content/standouts";
import { SelectedWork } from "./selected-work";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const stage = () => screen.getByTestId("spill");
const card = (name: string) => screen.getByRole("article", { name });

const open = (name: string) => within(card(name)).getByRole("button", { name: `${name}: open details` });

it("shows the four projects in order, each opening its details", () => {
  render(<SelectedWork items={homeCards} total={8} />);
  expect(screen.getAllByRole("article").map((c) => c.getAttribute("aria-label"))).toEqual(["Omnave", "PondoPath", "Tapik", "OSC Halalan 2025"]);
  for (const { project } of homeCards) expect(open(project.title)).toBeTruthy();
});

it("opens at once when the browser cannot watch the scroll", () => {
  render(<SelectedWork items={homeCards} total={8} />);
  expect(stage().hasAttribute("data-open")).toBe(true);
});

it("spills the cards only once the section scrolls into view", () => {
  let seen: (entries: { isIntersecting: boolean }[]) => void = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: typeof seen) {
        seen = cb;
      }
      observe() {}
      disconnect() {}
    },
  );
  render(<SelectedWork items={homeCards} total={8} />);
  expect(stage().hasAttribute("data-open")).toBe(false);
  act(() => seen([{ isIntersecting: true }]));
  expect(stage().hasAttribute("data-open")).toBe(true);
});

it("names the hovered project under the folder once the cursor rests, with no links to chase", () => {
  vi.useFakeTimers();
  render(<SelectedWork items={homeCards} total={8} />);
  fireEvent.pointerEnter(card("Omnave"), { pointerType: "mouse" });
  expect(card("Omnave").hasAttribute("data-on")).toBe(false);
  act(() => vi.advanceTimersByTime(120));
  expect(card("Omnave").hasAttribute("data-on")).toBe(true);
  expect(screen.getByTestId("spill-name").textContent).toBe("Omnave");
  expect(screen.queryByRole("link", { name: /open/i })).toBeNull();
  fireEvent.pointerLeave(screen.getByRole("list"), { pointerType: "mouse" });
  expect(card("Omnave").hasAttribute("data-on")).toBe(false);
  vi.useRealTimers();
});

it("lets a quick sweep across the pile pass without lifting every card", () => {
  vi.useFakeTimers();
  render(<SelectedWork items={homeCards} total={8} />);
  fireEvent.pointerEnter(card("Tapik"), { pointerType: "mouse" });
  act(() => vi.advanceTimersByTime(40));
  fireEvent.pointerLeave(card("Tapik"), { pointerType: "mouse" });
  fireEvent.pointerEnter(card("Omnave"), { pointerType: "mouse" });
  act(() => vi.advanceTimersByTime(40));
  fireEvent.pointerLeave(card("Omnave"), { pointerType: "mouse" });
  fireEvent.pointerEnter(card("PondoPath"), { pointerType: "mouse" });
  act(() => vi.advanceTimersByTime(120));
  expect(card("Tapik").hasAttribute("data-on")).toBe(false);
  expect(card("Omnave").hasAttribute("data-on")).toBe(false);
  expect(card("PondoPath").hasAttribute("data-on")).toBe(true);
  vi.useRealTimers();
});

it("brings a clicked card to the front with its line and links, and closes on Escape", async () => {
  render(<SelectedWork items={homeCards} total={8} />);
  fireEvent.click(open("Omnave"));
  const view = within(screen.getByRole("dialog", { name: "Omnave" }));
  expect(view.getByText(homeCards[0].blurb)).toBeTruthy();
  const live = view.getByRole("link", { name: /open/i });
  expect(live.getAttribute("href")).toBe(homeCards[0].project.href);
  expect(live.getAttribute("target")).toBe("_blank");
  expect(view.getByRole("link", { name: /case study/i }).getAttribute("href")).toBe("/projects/omnave");
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("gives Halalan only its case study, and closes from the close button", async () => {
  render(<SelectedWork items={homeCards} total={8} />);
  fireEvent.click(open("OSC Halalan 2025"));
  const view = within(screen.getByRole("dialog", { name: "OSC Halalan 2025" }));
  expect(view.queryByRole("link", { name: /open/i })).toBeNull();
  expect(view.getByRole("link", { name: /read/i }).getAttribute("href")).toBe("/projects/osc-halalan-2026");
  fireEvent.click(view.getByRole("button", { name: /close/i }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("ignores touch hover, so a tap goes straight to the card", () => {
  render(<SelectedWork items={homeCards} total={8} />);
  fireEvent.pointerEnter(card("Tapik"), { pointerType: "touch" });
  expect(card("Tapik").hasAttribute("data-on")).toBe(false);
});

it("follows keyboard focus, but not focus from a tap", () => {
  render(<SelectedWork items={homeCards} total={8} />);
  fireEvent.focus(open("PondoPath"));
  expect(card("PondoPath").hasAttribute("data-on")).toBe(true);
  fireEvent.blur(open("PondoPath"), { relatedTarget: document.body });
  expect(card("PondoPath").hasAttribute("data-on")).toBe(false);

  fireEvent.pointerDown(open("Tapik"), { pointerType: "touch" });
  fireEvent.focus(open("Tapik"));
  expect(card("Tapik").hasAttribute("data-on")).toBe(false);
});
