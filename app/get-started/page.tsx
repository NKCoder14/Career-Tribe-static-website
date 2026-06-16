"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function GetStartedPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setIsSubmitting(true);

      try {
        const form = new FormData();
        form.append("name", formData.name);
        form.append("email", formData.email);
        const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_URL || "";
        if (scriptUrl) {
          await fetch(scriptUrl, {
            method: "POST",
            body: form,
          });
        }
      } catch (error) {
        console.error("Error submitting form", error);
      } finally {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)] flex-col items-center justify-center bg-[#f9f9f9] px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white p-8 shadow-xl sm:p-10">
        {!isSubmitted ? (
          <>
            <div className="text-center">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Get Started
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Take the first step towards launching your career. Enter your details below.
              </p>
            </div>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1 block w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                    placeholder="Enter your Name" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1 block w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                    placeholder="Enter your Email" />
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full justify-center rounded-md bg-foreground px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-foreground/90 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-center py-6">
            <CheckCircle2 className="h-16 w-16 text-green-500 mb-6" />
            <h3 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Thank You!
            </h3>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Thank you for showing interest in our services, we&apos;ll get back to you shortly.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand-gold-dark transition-colors hover:text-brand-gold">
              <ArrowLeft className="h-4 w-4" />
              Return to Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}