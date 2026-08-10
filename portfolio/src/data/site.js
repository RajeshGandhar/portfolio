/** Central copy & links — edit this file to personalize the site. */
export const site = {
  name: "Rajesh Gandhar",
  role: "Frontend & Full-Stack Developer",
  location: "India",
  /** Used for the hero & about portrait `alt` text. */
  profilePhotoAlt:
    "Rajesh Gandhar — professional portrait in a tan suit, outdoor evening setting",
  tagline:
    "I build modern, fast, and user-focused web applications using React and JavaScript, with a strong focus on clean UI and performance.",

  email: "rajeshgandhar303@gmail.com",
  /** E.164-style number for tel: / WhatsApp links (India +91). */
  phone: "+919058964964",
  phoneDisplay: "+91 90589 64964",
  /** Navbar primary button — was a raw phone string (broken as href). */
  primaryCta: { href: "#contact", label: "Let's talk" },

  headings: {
    about: {
      eyebrow: "About",
      title: "Frontend-first, always learning",
      subtitle: "How I work and what I care about when I build for the web.",
    },
    skills: {
      eyebrow: "Skills",
      title: "Tech I use every day",
      subtitle: "From markup to databases — the tools behind my projects.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's work together",
      subtitle:
        "Tell me about your idea, timeline, or role — I usually reply within a day or two.",
    },
  },

  social: {
    github: "https://github.com/RajeshGandhar",
    linkedin: "https://www.linkedin.com/in/rajesh-gandhar-405463274/",
    twitter: "https://x.com/rajeshgandhar38",
  },

  about: {
    paragraphs: [
      "I am a passionate Frontend Developer focused on building modern and responsive web applications. Currently, I am improving my skills in full-stack development with JavaScript and React.",
      "I enjoy turning ideas into real-world projects, learning new technologies, and continuously improving my coding and design skills.",
    ],
    highlights: [
      "Frontend focused (React + JavaScript)",
      "Building real-world projects",
      "Fast learner & consistent developer",
    ],
  },

  skills: [
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React", icon: "react" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Git", icon: "git" },
    { name: "Node.js", icon: "nodejs" },
    { name: "MongoDB", icon: "mongodb" },
  ],

  projects: [
    {
      title: "Personal Portfolio Website",
      description:
        "A modern portfolio website showcasing my skills, projects, and contact information with smooth animations.",
      stack: ["React", "Tailwind CSS"],
      accent: "from-violet-500/30 to-cyan-400/20",
      liveUrl: "#contact",
      repoUrl: "https://github.com/RajeshGandhar",
    },
    {
      title: "Notes App (Google Keep Clone)",
      description:
        "A notes application with features like adding, deleting, and organizing notes with a clean UI.",
      stack: ["React", "JavaScript", "CSS"],
      accent: "from-emerald-500/30 to-teal-400/20",
      liveUrl: "#contact",
      repoUrl: "https://github.com/RajeshGandhar",
    },
    {
      title: "E-Commerce Website",
      description:
        "An online shopping website with product listing, cart system, and responsive design.",
      stack: ["React", "Node.js", "MongoDB"],
      accent: "from-sky-500/30 to-indigo-500/20",
      liveUrl: "#contact",
      repoUrl: "https://github.com/RajeshGandhar",
    },
  ],

  experience: [
    {
      role: "Frontend Developer (Self-Learning)",
      company: "Personal Projects",
      period: "2024 — Present",
      points: [
        "Built multiple real-world projects using React and JavaScript.",
        "Improved UI/UX skills with modern design techniques.",
        "Learning full-stack development with Node.js and MongoDB.",
      ],
    },
  ],

  testimonials: [
    {
      quote:
        "Rajesh is a dedicated learner who continuously improves his development skills and builds practical projects.",
      author: "Self Growth",
      title: "Personal Journey",
    },
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];