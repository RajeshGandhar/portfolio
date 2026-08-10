import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Kind words from people I&apos;ve worked with"
          subtitle="Social proof you can replace with real references or logos."
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {site.testimonials.map((t, i) => (
            <motion.li
              key={t.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass relative overflow-hidden rounded-2xl p-8"
            >
              <FaQuoteLeft
                className="absolute right-6 top-6 h-10 w-10 text-cyan-400/15"
                aria-hidden
              />
              <blockquote className="relative text-base leading-relaxed text-white/85">
                “{t.quote}”
              </blockquote>
              <footer className="relative mt-6 border-t border-white/10 pt-6">
                <p className="font-semibold text-white">{t.author}</p>
                <p className="text-sm text-white/55">{t.title}</p>
              </footer>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
