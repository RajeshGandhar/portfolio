import { motion } from "framer-motion";
import { HiArrowDown, HiOutlineMail } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Container from "../components/Container";
import { site } from "../data/site";
import profilePhoto from "../assets/profile.png";

export default function Home() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 flex-col justify-center pt-24"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] lg:gap-14">
          <div className="order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-cyan-300/90"
            >
              {site.location}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.55 }}
              className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient">{site.name}</span>
              <span className="text-white"> — {site.role}.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl"
            >
              {site.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-300"
              >
                View work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                <HiOutlineMail className="h-5 w-5" />
                Contact
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="mt-14 flex items-center gap-5 text-white/60"
            >
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
                aria-label="GitHub"
              >
                <FaGithub className="h-6 w-6" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-6 w-6" />
              </a>
              <span className="h-4 w-px bg-white/20" aria-hidden />
              <a
                href={`mailto:${site.email}`}
                className="text-sm font-medium text-white/80 hover:text-cyan-200"
              >
                {site.email}
              </a>
            </motion.div>

            <motion.a
              href="#about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white/80 lg:mt-16"
            >
              <span>Scroll</span>
              <HiArrowDown className="h-4 w-4 animate-bounce" />
            </motion.a>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="relative order-1 mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:order-2 lg:mx-0 lg:max-w-none"
          >
            <div
              className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-cyan-500/25 via-transparent to-violet-500/20 blur-2xl"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] shadow-2xl shadow-black/50 ring-1 ring-white/10">
              <div className="aspect-[3/4] w-full">
                <img
                  src={profilePhoto}
                  alt={site.profilePhotoAlt}
                  width={720}
                  height={960}
                  className="h-full w-full object-cover object-[center_15%]"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
