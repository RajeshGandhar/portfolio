import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";
import { FaWhatsapp } from "react-icons/fa";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const form = formRef.current;
    if (!form) return;

    const fd = new FormData(form);
    const name = String(fd.get("user_name") || "").trim();
    const email = String(fd.get("user_email") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Please fill in all fields.");
      return;
    }

    const configured = serviceId && templateId && publicKey;

    try {
      if (configured) {
        setStatus("sending");
        await emailjs.sendForm(serviceId, templateId, form, publicKey);
        setStatus("sent");
        form.reset();
      } else {
        const subject = encodeURIComponent(`Portfolio contact from ${name}`);
        const body = encodeURIComponent(`${message}\n\n— ${email}`);
        window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
        setStatus("sent");
      }
    } catch {
      setStatus("idle");
      setError("Something went wrong. Try email directly or check your EmailJS keys.");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s build something great"
          subtitle="Tell me about your project, timeline, and goals — I typically reply within two business days."
        />
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-white/75"
          >
            <p className="text-base leading-relaxed">
              Prefer email? Reach me at{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-cyan-200 hover:underline">
                {site.email}
              </a>
              .
            </p>
            {site.phone && (
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base">
                <a
                  href={`tel:${site.phone}`}
                  className="font-medium text-cyan-200 hover:underline"
                >
                  {site.phoneDisplay ?? site.phone}
                </a>
                <span className="text-white/35">·</span>
                <a
                  href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-white/90 transition hover:bg-white/10"
                >
                  <FaWhatsapp className="h-4 w-4 text-emerald-400" aria-hidden />
                  WhatsApp
                </a>
              </p>
            )}
            {!serviceId && (
              <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-100/90">
                Optional: set{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">
                  VITE_EMAILJS_SERVICE_ID
                </code>
                ,{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">
                  VITE_EMAILJS_TEMPLATE_ID
                </code>
                , and{" "}
                <code className="rounded bg-black/30 px-1.5 py-0.5 text-xs">
                  VITE_EMAILJS_PUBLIC_KEY
                </code>{" "}
                for in-browser sends; otherwise the form opens your mail client.
              </p>
            )}
          </motion.div>

          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <div>
              <label htmlFor="user_name" className="mb-1.5 block text-sm font-medium text-white/80">
                Name
              </label>
              <input
                id="user_name"
                name="user_name"
                type="text"
                autoComplete="name"
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/35 outline-none ring-cyan-400/40 transition focus:border-cyan-400/50 focus:ring-2"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label htmlFor="user_email" className="mb-1.5 block text-sm font-medium text-white/80">
                Email
              </label>
              <input
                id="user_email"
                name="user_email"
                type="email"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/35 outline-none ring-cyan-400/40 transition focus:border-cyan-400/50 focus:ring-2"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white/80">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white placeholder:text-white/35 outline-none ring-cyan-400/40 transition focus:border-cyan-400/50 focus:ring-2"
                placeholder="A few lines about what you’re looking for…"
              />
            </div>
            {error && <p className="text-sm text-rose-300">{error}</p>}
            {status === "sent" && !error && (
              <p className="text-sm text-emerald-300">
                Thanks — your message is on its way.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-xl bg-cyan-500 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-10"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}
