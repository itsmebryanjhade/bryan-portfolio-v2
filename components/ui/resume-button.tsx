import { Download } from "lucide-react";

/** Downloads the resume (public/resume.pdf, exported from resume/resume.html) under a readable file name. */
export function ResumeButton() {
  return (
    <a
      href="/resume.pdf"
      download="Bryan-Jhade-B-Ebuan-Resume.pdf"
      className="inline-flex h-10 items-center gap-2 rounded-pill border border-border bg-card px-5 text-sm font-medium text-fg transition-colors duration-150 hover:border-border-hover hover:bg-hover"
    >
      <Download size={16} strokeWidth={1.6} aria-hidden="true" />
      Download resume<span className="sr-only"> (PDF)</span>
    </a>
  );
}
