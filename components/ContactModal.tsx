"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";

type ContactModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) setSubmitted(false);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
    } finally {
      setSubmitted(true);
      form.reset();
    }
  };

  if (!open || !mounted) return null;

  const field =
    "w-full border border-border bg-white px-4 py-3 font-sans text-[15px] text-foreground outline-none placeholder:text-muted focus:border-foreground";

  return createPortal(
    <>
      <div
        className="fixed inset-0 z-[100]"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
        onClick={onClose}
        role="presentation"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        className="fixed left-1/2 top-1/2 z-[101] w-[90%] max-w-[560px] -translate-x-1/2 -translate-y-1/2 bg-white p-10"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center font-sans text-[20px] leading-none text-muted transition-opacity hover:opacity-60"
        >
          ×
        </button>

        <h3 id="contact-modal-title" className="pr-8 font-display text-[28px] font-light text-foreground">
          Get in touch
        </h3>

        {submitted ? (
          <p className="mt-8 font-sans text-[16px] text-foreground">
            Message sent. I&apos;ll be in touch soon.
          </p>
        ) : (
          <form
            action="https://formspree.io/f/mbdnwrdy"
            method="POST"
            onSubmit={handleSubmit}
            className="mt-8 space-y-4 text-left"
          >
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input id="name" name="name" type="text" required placeholder="Name" className={field} />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input id="email" name="email" type="email" required placeholder="Email" className={field} />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea id="message" name="message" required rows={6} placeholder="Message" className={`${field} resize-y`} />
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                className="rounded-full bg-foreground px-8 py-3 font-sans text-[15px] text-white transition-colors hover:bg-[#333]"
              >
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
    </>,
    document.body
  );
}
