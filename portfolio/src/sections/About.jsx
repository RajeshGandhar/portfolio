import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow={site.headings.about.eyebrow}
          title={site.headings.about.title}
          subtitle={site.headings.about.subtitle}
        />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-base leading-relaxed text-white/75"
          >
            {site.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass divide-y divide-white/10 rounded-2xl p-6"
          >
            {site.about.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 py-4 first:pt-0 last:pb-0">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                <span className="text-sm font-medium text-white/90">{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
}
