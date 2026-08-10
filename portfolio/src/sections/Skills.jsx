import { motion } from "framer-motion";
import {
  SiCss3,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from "react-icons/si";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";

const iconMap = {
  html: SiHtml5,
  css: SiCss3,
  javascript: SiJavascript,
  react: SiReact,
  tailwind: SiTailwindcss,
  git: SiGit,
  nodejs: SiNodedotjs,
  mongodb: SiMongodb,
};

export default function Skills() {
  const h = site.headings.skills;
  return (
    <section id="skills" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.skills.map((skill, i) => {
            const Icon = iconMap[skill.icon];
            return (
              <motion.li
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <div className="glass flex h-full items-center gap-4 rounded-2xl p-5 transition hover:border-cyan-400/30 hover:bg-white/[0.07]">
                  {Icon ? (
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl text-cyan-200">
                      <Icon aria-hidden />
                    </span>
                  ) : (
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-xs font-bold uppercase text-cyan-200"
                      aria-hidden
                    >
                      {skill.name.slice(0, 2)}
                    </span>
                  )}
                  <span className="font-medium text-white/95">{skill.name}</span>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
