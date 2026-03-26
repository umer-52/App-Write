"use client";

import Container from "@/components/ui/Container";
import PageHeader from "@/components/pages/PageHeader";
import Button from "@/components/ui/Button";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="relative bg-dark-400 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(124,58,237,0.08)_0%,transparent_60%)] pointer-events-none" />
      <Container className="relative z-10 py-24 lg:py-28">
        <PageHeader
          title="Contact"
          description="Tell us about your project. This form is a UI shell — connect it to your backend or form provider."
        />

        <form
          onSubmit={onSubmit}
          className="max-w-lg mx-auto space-y-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8"
          noValidate
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-1.5">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className="w-full rounded-lg border border-white/[0.1] bg-dark-300 px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              placeholder="Ada Lovelace"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-1.5">
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-white/[0.1] bg-dark-300 px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full rounded-lg border border-white/[0.1] bg-dark-300 px-3 py-2.5 text-sm text-white placeholder:text-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 resize-y min-h-[120px]"
              placeholder="What are you building?"
            />
          </div>
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Send message
          </Button>
          {sent ? (
            <p className="text-sm text-green-400/90" role="status">
              Thanks — your message was recorded locally for this demo.
            </p>
          ) : null}
        </form>
      </Container>
    </div>
  );
}
