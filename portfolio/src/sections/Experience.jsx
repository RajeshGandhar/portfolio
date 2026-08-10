import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've made an impact"
          subtitle="Roles that shaped how I lead, collaborate, and ship."
        />
        <ol className="relative border-l border-white/15 pl-8 md:pl-10">
          {site.experience.map((job, i) => (
            <motion.li
              key={job.company + job.period}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative pb-14 last:pb-0"
            >
              <span className="absolute -left-[9px] top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-cyan-400 bg-[#0f172a] md:-left-[11px]" />
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300/90">
                {job.period}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-white">{job.role}</h3>
              <p className="text-sm font-medium text-white/60">{job.company}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
