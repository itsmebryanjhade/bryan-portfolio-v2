import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

import CertificationsPage from "./page";

afterEach(cleanup);

it("lists 6 certificates that open in an in-page viewer, with no PDF links", () => {
  render(<CertificationsPage />);
  expect(screen.queryAllByRole("link").filter((a) => a.getAttribute("href")?.endsWith(".pdf"))).toHaveLength(0);
  const buttons = screen.getAllByRole("button", { name: /^view /i });
  expect(buttons).toHaveLength(6);
  fireEvent.click(buttons[0]);
  expect(screen.getByRole("dialog")).toBeInTheDocument();
});

it("standalone badge grid has 8 items", () => {
  render(<CertificationsPage />);
  const grid = screen.getByRole("list", { name: "Badges" });
  expect(within(grid).getAllByRole("listitem")).toHaveLength(8);
});

it("shows all certificates in one grid, each with its topic, then the badges", () => {
  render(<CertificationsPage />);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(["Certificates", "Google AI course badges"]);
  const all = screen.getByRole("region", { name: "Certificates" });
  expect(within(all).getByText("06")).toBeInTheDocument();
  expect(within(all).getAllByText("AI")).toHaveLength(3);
  expect(within(all).getByText("Game development")).toBeInTheDocument();
  expect(within(all).getAllByText(/Verified badge/)).toHaveLength(3);
});
