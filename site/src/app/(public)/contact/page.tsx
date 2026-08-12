"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";

type FormState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "success" }
  | { kind: "rate_limited"; message: string }
  | { kind: "server_error"; message: string };

export default function ContactPage() {
  const [state, setState] = useState<FormState>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      // Parse defensively — an infrastructure error may return HTML.
      const payload = await res.json().catch(() => null);

      if (res.ok) {
        // Success is only claimed when the server confirms it.
        setState({ kind: "success" });
        reset();
        return;
      }

      const code = payload?.code;

      if (code === "VALIDATION_ERROR") {
        const fieldErrors = payload?.fieldErrors as
          | Record<string, string[]>
          | undefined;
        if (fieldErrors) {
          for (const [field, messages] of Object.entries(fieldErrors)) {
            if (field in data && messages?.[0]) {
              setError(field as keyof ContactFormData, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }
        setState({ kind: "idle" });
        return;
      }

      if (code === "RATE_LIMITED") {
        setState({
          kind: "rate_limited",
          message:
            payload?.error ??
            "You've sent several messages already. Please try again later.",
        });
        return;
      }

      setState({
        kind: "server_error",
        message:
          payload?.error ??
          "We couldn't save your message right now. Please email me directly at rajeshgandhar303@gmail.com.",
      });
    } catch {
      setState({
        kind: "server_error",
        message:
          "Couldn't reach the server. Please check your connection, or email me directly at rajeshgandhar303@gmail.com.",
      });
    }
  };

  return (
    <div className="pt-24">
      <section className="section">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left */}
            <FadeIn as="div">
              <SectionHeading
                eyebrow="Contact"
                title="Let's build something."
                subtitle="I'm open to roles in eCommerce, marketplace, and commerce-tech companies. If you're building something interesting, I'd like to hear about it."
              />
              <FadeInStagger as="div" className="mt-8 space-y-4" stagger={0.08}>
                <FadeInItem>
                  <a
                    href="mailto:rajeshgandhar303@gmail.com"
                    className="flex items-center gap-3 text-[#8b95a1] hover:text-[#a8ff3e] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg border border-[rgba(255,255,255,0.08)] flex items-center justify-center group-hover:border-[rgba(168,255,62,0.3)] transition-colors">
                      <Mail size={15} />
                    </div>
                    <span className="text-sm">rajeshgandhar303@gmail.com</span>
                  </a>
                </FadeInItem>
                <FadeInItem>
                  <a
                    href="https://github.com/RajeshGandhar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#8b95a1] hover:text-[#a8ff3e] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg border border-[rgba(255,255,255,0.08)] flex items-center justify-center group-hover:border-[rgba(168,255,62,0.3)] transition-colors">
                      <FaGithub size={15} />
                    </div>
                    <span className="text-sm">github.com/RajeshGandhar</span>
                  </a>
                </FadeInItem>
                <FadeInItem>
                  <a
                    href="https://www.linkedin.com/in/rajesh-gandhar-405463274/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[#8b95a1] hover:text-[#a8ff3e] transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg border border-[rgba(255,255,255,0.08)] flex items-center justify-center group-hover:border-[rgba(168,255,62,0.3)] transition-colors">
                      <FaLinkedin size={15} />
                    </div>
                    <span className="text-sm">linkedin.com/in/rajesh-gandhar-405463274</span>
                  </a>
                </FadeInItem>
              </FadeInStagger>
            </FadeIn>

            {/* Right — Form */}
            <FadeIn as="div" delay={0.15}>
              {state.kind === "success" ? (
                <div className="glass rounded-2xl p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-[rgba(168,255,62,0.1)] border border-[rgba(168,255,62,0.2)] flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#a8ff3e] text-xl">✓</span>
                  </div>
                  <h2 className="text-lg font-semibold text-[#f0f4f8] mb-2">Message received.</h2>
                  <p className="text-sm text-[#8b95a1]">
                    It&apos;s saved and I&apos;ll get back to you within a couple of days.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="glass rounded-2xl p-6 space-y-5"
                  noValidate
                >
                  {/* Honeypot — hidden from users */}
                  {/* Honeypot. Hidden from sight and from assistive
                      tech, and removed from the tab order, so only a
                      bot fills it. It carries a real id/label pair so
                      it is valid markup rather than an orphan input. */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-hp">Leave this field empty</label>
                    <input
                      id="contact-hp"
                      type="text"
                      {...register("honeypot")}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field id="name" label="Name" error={errors.name?.message} required>
                      <input
                        id="name"
                        {...register("name")}
                        placeholder="Your name"
                        className="input-field"
                        autoComplete="name"
                        required
                        aria-required="true"
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                    </Field>
                    <Field id="email" label="Email" error={errors.email?.message} required>
                      <input
                        id="email"
                        {...register("email")}
                        type="email"
                        placeholder="your@email.com"
                        className="input-field"
                        autoComplete="email"
                        required
                        aria-required="true"
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                    </Field>
                  </div>

                  <Field id="company" label="Company" error={errors.company?.message}>
                    <input
                      id="company"
                      {...register("company")}
                      placeholder="Company (optional)"
                      className="input-field"
                      autoComplete="organization"
                      aria-invalid={errors.company ? true : undefined}
                      aria-describedby={errors.company ? "company-error" : undefined}
                    />
                  </Field>

                  <Field id="message" label="Message" error={errors.message?.message} required>
                    <textarea
                      id="message"
                      {...register("message")}
                      rows={5}
                      placeholder="Tell me about the role or project..."
                      className="input-field resize-none"
                      required
                      aria-required="true"
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                  </Field>

                  {state.kind === "rate_limited" && (
                    <div
                      role="status"
                      className="p-3 rounded-lg bg-[rgba(245,158,11,0.08)] border border-[rgba(245,158,11,0.2)]"
                    >
                      <p className="text-sm text-[#f59e0b]">{state.message}</p>
                    </div>
                  )}

                  {state.kind === "server_error" && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.2)]"
                    >
                      <p className="text-sm text-[#ef4444]">{state.message}</p>
                    </div>
                  )}

                  <Button
                    variant="primary"
                    size="lg"
                    type="submit"
                    className="w-full"
                    disabled={state.kind === "loading"}
                  >
                    {state.kind === "loading" ? "Sending…" : "Send Message"}
                  </Button>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </section>

    </div>
  );
}

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  /** Must match the input's id — this is what ties them together. */
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-xs font-mono text-[#8b95a1] uppercase tracking-wide block"
      >
        {label}
        {required && (
          <span className="text-[#a8ff3e] ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-[#ef4444]">
          {error}
        </p>
      )}
    </div>
  );
}
