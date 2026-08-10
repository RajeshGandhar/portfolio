import { motion } from "framer-motion";
import { HiExternalLink, HiOutlineMail } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          subtitle="Recent builds — swap in your own screenshots and links in src/data/site.js."
        />
        <ul className="grid gap-8 lg:grid-cols-3">
          {site.projects.map((project, i) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-xl shadow-black/20 transition hover:border-cyan-400/25"
            >
              <div
                className={`relative aspect-[16/10] bg-gradient-to-br ${project.accent} p-6`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
                <p className="relative text-xs font-semibold uppercase tracking-wider text-white/70">
                  Featured
                </p>
                <h3 className="relative mt-2 text-xl font-semibold text-white">
                  {project.title}
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm leading-relaxed text-white/70">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-3">
                  <a
                    href={project.liveUrl}
                    {...(project.liveUrl.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-cyan-500/90 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    {project.liveUrl.startsWith("#") ? "Get in touch" : "Live"}
                    {project.liveUrl.startsWith("#") ? (
                      <HiOutlineMail className="h-4 w-4" />
                    ) : (
                      <HiExternalLink className="h-4 w-4" />
                    )}
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white/90 transition hover:bg-white/10"
                    aria-label={`${project.title} repository`}
                  >
                    <FaGithub className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
