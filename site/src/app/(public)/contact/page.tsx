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

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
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
              {status === "success" ? (
                <div className="glass rounded-2xl p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-[rgba(168,255,62,0.1)] border border-[rgba(168,255,62,0.2)] flex items-center justify-center mx-auto mb-4">
                    <span className="text-[#a8ff3e] text-xl">✓</span>
                  </div>
                  <h2 className="text-lg font-semibold text-[#f0f4f8] mb-2">Message sent.</h2>
                  <p className="text-sm text-[#8b95a1]">I'll get back to you within a couple of days.</p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="glass rounded-2xl p-6 space-y-5"
                  noValidate
                >
                  {/* Honeypot — hidden from users */}
                  <input
                    type="text"
                    {...register("honeypot")}
                    className="sr-only"
                    tabIndex={-1}
                    aria-hidden="true"
                    autoComplete="off"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Name" error={errors.name?.message} required>
                      <input
                        {...register("name")}
                        placeholder="Your name"
                        className="input-field"
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Email" error={errors.email?.message} required>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="your@email.com"
                        className="input-field"
                        autoComplete="email"
                      />
                    </Field>
                  </div>

                  <Field label="Company" error={errors.company?.message}>
                    <input
                      {...register("company")}
                      placeholder="Company (optional)"
                      className="input-field"
                      autoComplete="organization"
                    />
                  </Field>

                  <Field label="Message" error={errors.message?.message} required>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Tell me about the role or project..."
                      className="input-field resize-none"
                    />
                  </Field>

                  {status === "error" && (
                    <p className="text-sm text-[#ef4444]">
                      Something went wrong. Please email me directly at rajeshgandhar303@gmail.com
                    </p>
                  )}

                  <Button
                    variant="primary"
                    size="lg"
                    type="submit"
                    className="w-full"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send Message"}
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
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-mono text-[#8b95a1] uppercase tracking-wide">
        {label}
        {required && <span className="text-[#a8ff3e] ml-1">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-[#ef4444]">{error}</p>}
    </div>
  );
}
