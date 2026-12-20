"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { profile } from "@/content/profile";
import { FOCUSABLE } from "@/lib/focus";

const field =
  // 16px text on phones: iPhone zooms the page in on any field smaller than that.
  "w-full rounded-nav border border-border bg-bg/70 px-3 font-sans text-base normal-case tracking-normal sm:text-sm text-fg outline-none transition-colors duration-150 placeholder:text-faint hover:border-border-hover focus:border-fg/60";

/** Builds the mailto link the form opens: subject names the sender, body carries the message and a reply address. */
export function buildMailto(to: string, data: { first: string; last: string; email: string; message: string }) {
  const name = `${data.first} ${data.last}`.trim();
  const subject = `Hello from ${name}`;
  const body = `${data.message}\n\n— ${name}\n${data.email}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLFormElement>(null);
  const titleId = useId();

  // On open, focus the first field with a mouse and keyboard; on touch screens focus the dialog itself,
  // so the on-screen keyboard only comes up when someone taps a field. Focus goes back to whatever
  // opened the dialog on close.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const touch = window.matchMedia?.("(hover: none)").matches;
    if (touch) dialogRef.current?.focus({ preventScroll: true });
    else dialogRef.current?.querySelector<HTMLElement>("input")?.focus();
    return () => {
      if (opener?.isConnected) opener.focus();
    };
  }, [open]);

  if (!open) return null;

  function onKeyDown(e: React.KeyboardEvent) {
    // Keep keys from reaching a parent dialog (the mobile drawer) through the portal.
    e.stopPropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const els = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    if (!els || els.length === 0) return;
    const firstEl = els[0];
    const lastEl = els[els.length - 1];
    if ((e.shiftKey && document.activeElement === firstEl) || (!e.shiftKey && document.activeElement === lastEl)) {
      e.preventDefault();
      (e.shiftKey ? lastEl : firstEl).focus();
    }
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    window.location.href = buildMailto(profile.email, {
      first: get("first"),
      last: get("last"),
      email: get("email"),
      message: get("message"),
    });
    onClose();
  }

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" onKeyDown={onKeyDown}>
      <div className="absolute inset-0 bg-bg/70 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <form
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onSubmit={onSubmit}
        className="sheet-drop relative isolate w-full max-w-md overflow-hidden rounded-[18px] border border-border bg-panel p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] outline-none sm:p-6"
      >
        <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-(--grain-panel) [background-image:var(--noise)] [background-size:220px_220px]" />
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mono-label text-faint">[ Say hi ]</p>
            <h2 id={titleId} className="mt-2.5 text-[28px] font-semibold leading-none tracking-[-0.035em] text-fg">
              Let&apos;s talk
            </h2>
            <p className="mt-2.5 font-mono text-[11px] tracking-[0.02em] text-faint">{profile.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex h-8 w-8 items-center justify-center rounded-nav border border-border text-muted transition-colors duration-150 hover:border-border-hover hover:bg-hover hover:text-fg"
          >
            <X size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-2 mono-label text-faint">
            First name
            <input name="first" required autoComplete="given-name" className={`${field} h-10`} />
          </label>
          <label className="flex flex-col gap-2 mono-label text-faint">
            Last name
            <input name="last" autoComplete="family-name" className={`${field} h-10`} />
          </label>
          <label className="col-span-2 flex flex-col gap-2 mono-label text-faint">
            Email
            <input name="email" type="email" required autoComplete="email" className={`${field} h-10`} />
          </label>
          <label className="col-span-2 flex flex-col gap-2 mono-label text-faint">
            Message
            <textarea name="message" required rows={5} className={`${field} resize-none py-2.5 leading-relaxed`} />
          </label>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-[11px] leading-snug text-faint">Opens your email app with this message ready to send.</p>
          <button
            type="submit"
            className="mono-label inline-flex h-10 flex-none items-center gap-2 rounded-pill bg-fg px-5 text-bg transition-opacity duration-150 hover:opacity-85"
          >
            Send <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
