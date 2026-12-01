import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ResumeButton } from "./resume-button";

it("downloads the resume PDF under a readable name", () => {
  render(<ResumeButton />);
  const link = screen.getByRole("link", { name: /download resume/i });
  expect(link).toHaveAttribute("href", "/resume.pdf");
  expect(link).toHaveAttribute("download", "Bryan-Jhade-B-Ebuan-Resume.pdf");
});
