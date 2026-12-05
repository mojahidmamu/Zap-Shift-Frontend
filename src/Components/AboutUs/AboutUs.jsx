
import React from "react";
import { Link } from "react-router";
import { motion, useReducedMotion } from "framer-motion";

import {
  Rocket,
  ShieldCheck,
  Clock3,
  Users,
  Truck,
  MapPin,
  Globe,
  HeartHandshake,
  TrendingUp,
  Target,
  Eye,
  Github,
  Linkedin, 
  Globe2,
  ArrowUpRight,
  ArrowRight,
  Package,
  CheckCircle2,
  Sparkles,
  Code2,
  Palette,
  ClipboardCheck,
  Lightbulb,
  FileText,
  Presentation,
  Megaphone,
  Search,
  X,
} from "lucide-react";

import {
  FaFacebookF,  FaGithub,
  FaLinkedinIn,
  FaGlobe,
} from "react-icons/fa";

import Mojahid from "../../../src/assets/assets/Group_Member/Mojahid.jpeg";
import Chaiuching from "../../../src/assets/assets/Group_Member/Chaiuching.jpeg";
import Ananta from "../../../src/assets/assets/Group_Member/Ananta.jpeg";

const projectInfo = {
  name: "Zap Shift",
  team: "SIX_ZERO",
  tagline: "Moving Ideas. Delivering Solutions.",
  description:
    "A modern delivery-focused platform designed to make parcel management, delivery services, and customer experiences simpler and more convenient.",
};


const personalLinks = [
  {
    name: "GitHub",
    url: "https://github.com/mojahidmamu",
    icon: FaGithub,
    color: "hover:bg-slate-800 hover:text-white",
  },
  {
    name: "LinkedIn",
    // Replace this with your actual LinkedIn profile URL.
    url: "https://www.linkedin.com/in/your-linkedin-profile/",
    icon: FaLinkedinIn,
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/abdullah.all.mojahid.2024",
    icon: FaFacebookF,
    color: "hover:bg-blue-500 hover:text-white",
  },
  {
    name: "Portfolio",
    url: "https://portfolio-website-roan-kappa-72.vercel.app/",
    icon: FaGlobe,
    color: "hover:bg-cyan-600 hover:text-white",
  },
];


const projectHighlights = [
  {
    value: "06",
    label: "Team Members",
    icon: Users,
  },
  {
    value: "01",
    label: "Shared Vision",
    icon: Target,
  },
  {
    value: "SIX_ZERO",
    label: "Our Team",
    icon: Rocket,
  },
];

const missionVision = [
  {
    title: "Our Mission",
    description:
      "To provide seamless, reliable, and affordable parcel delivery services that connect businesses and individuals across Bangladesh, ensuring every package reaches its destination safely and on time.",
    icon: Target,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    number: "01",
  },
  {
    title: "Our Vision",
    description:
      "To become a trusted and technology-driven logistics platform, empowering local businesses and creating a convenient, connected, and sustainable delivery ecosystem.",
    icon: Eye,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    number: "02",
  },
];

const coreValues = [
  {
    title: "Reliability",
    description:
      "Building trust through dependable services and responsible delivery management.",
    icon: ShieldCheck,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Speed",
    description:
      "Making delivery processes smoother and more efficient through smart solutions.",
    icon: Clock3,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    title: "Customer First",
    description:
      "Creating convenient experiences by understanding and prioritizing customer needs.",
    icon: HeartHandshake,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Innovation",
    description:
      "Continuously improving our ideas through technology, creativity, and collaboration.",
    icon: TrendingUp,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
];


const workingSteps = [
  {
    step: "01",
    title: "Book a Parcel",
    description:
      "Enter your pickup and delivery details through the platform.",
    icon: MapPin,
  },
  {
    step: "02",
    title: "Rider Assigned",
    description:
      "The delivery process is coordinated with an assigned rider.",
    icon: Users,
  },
  {
    step: "03",
    title: "Fast Delivery",
    description:
      "Follow the parcel journey until it reaches its destination.",
    icon: Truck,
  },
];

const teamMembers = [
  {
    name: "Abdullah all Mojahid",
    role: "Team Leader",
    responsibilities: [
      "Lead Developer",
      "UI/UX & Design Coordinator",
      "QA & Testing Coordinator",
    ],
    initials: "AM",
    image: Mojahid,
    isLeader: true,
    icon: Rocket,
    accent: "from-blue-500 to-cyan-400",
    description:
      "Responsible for leading the team, coordinating development, managing UI/UX design, and overseeing quality assurance and testing.",
  },
  {
    name: "Iktiar Alim Chowdhury",
    role: "Project Manager & Technical Lead",
    responsibilities: [
      "Project Management",
      "Technical Coordination",
    ],
    initials: "IC",
    image: "",
    isLeader: false,
    icon: Code2,
    accent: "from-violet-500 to-purple-400",
    description:
      "Responsible for project coordination, technical planning, and guiding the overall technical direction.",
  },
  {
    name: "Manoch Chakma",
    role: "Documentation Manager",
    responsibilities: [
      "Documentation Management",
      "Project Progress Tracking",
    ],
    initials: "MC",
    image: "",
    isLeader: false,
    icon: FileText,
    accent: "from-emerald-500 to-teal-400",
    description:
      "Responsible for maintaining project documentation and tracking the team's progress and milestones.",
  },
  {
    name: "Chaiuching Marma",
    role: "Presentation Manager",
    responsibilities: [
      "Presentation Management",
      "Content & Copywriting",
    ],
    initials: "CM",
    image: Chaiuching,
    isLeader: false,
    icon: Presentation,
    accent: "from-amber-500 to-orange-400",
    description:
      "Responsible for organizing presentations, preparing project content, and maintaining clear communication.",
  },
  {
    name: "Kabita Chakma",
    role: "Digital Marketing Specialist",
    responsibilities: [
      "Digital Marketing",
      "Sales & Promotion",
    ],
    initials: "KC",
    image: "",
    isLeader: false,
    icon: Megaphone,
    accent: "from-pink-500 to-rose-400",
    description:
      "Responsible for digital marketing strategies, promotional activities, and sales-related research.",
  },
  {
    name: "Ananta Chakma",
    role: "Business Analyst & Researcher",
    responsibilities: [
      "Requirement Analysis",
      "Business Research",
    ],
    initials: "AC",
    image: Ananta,
    isLeader: false,
    icon: Search,
    accent: "from-cyan-500 to-blue-400",
    description:
      "Responsible for identifying project requirements, analyzing business needs, and conducting research.",
  },
];

// ======================================================
// ANIMATION VARIANTS
// ======================================================

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

// ======================================================
// REUSABLE SECTION HEADER
// ======================================================

const SectionHeader = ({ eyebrow, title, highlight, description }) => {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
        <Sparkles size={14} />
        {eyebrow}
      </span>

      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {title}{" "}
        <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
          {highlight}
        </span>
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
          {description}
        </p>
      )}

      <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
    </motion.div>
  );
};

// ======================================================
// TEAM MEMBER CARD
// ======================================================

const TeamMemberCard = ({ member, index, shouldReduceMotion }) => {
  const Icon = member.icon;

  return (
    <motion.article
      variants={shouldReduceMotion ? {} : fadeUpVariants}
      whileHover={shouldReduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-3xl border bg-[#0D1B2E] transition-all duration-300 hover:shadow-2xl ${
        member.isLeader
          ? "border-blue-500/50 shadow-lg shadow-blue-500/10"
          : "border-slate-800 hover:border-slate-600"
      }`}
    >
      {/* Top gradient */}
      <div
        className={`absolute left-0 top-0 z-10 h-1 w-full bg-gradient-to-r ${member.accent}`}
      />

      {/* Profile image / placeholder */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-800 to-slate-950 sm:h-60">

        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4">
            <div
              className={`flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-slate-600 bg-slate-800/80 text-3xl font-black text-white transition-all duration-500 group-hover:scale-110 group-hover:border-blue-400`}
            >
              {member.initials}
            </div>

            <span className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-1.5 text-xs font-medium text-slate-400">
              Add member photo
            </span>
          </div>
        )}

        {/* Photo overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1B2E] via-transparent to-transparent opacity-80" />

        {/* Leader badge */}
        {member.isLeader && (
          <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-600/90 px-3 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-sm">
            <Rocket size={13} />
            Team Leader
          </div>
        )}

        {/* Member number */}
        <span className="absolute bottom-3 right-5 z-10 text-5xl font-black text-white/10">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Member information */}
      <div className="relative p-6">

        <div className="mb-3 flex items-center gap-2">
          <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400 transition-all duration-300 group-hover:bg-blue-500 group-hover:text-white">
            <Icon size={17} />
          </div>

          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-300">
            {member.isLeader ? "Leadership" : "Team Member"}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-blue-300">
          {member.name}
        </h3>

        <p className="mt-2 text-sm font-semibold leading-6 text-cyan-400">
          {member.role}
        </p>

        <p className="mt-3 text-xs leading-6 text-slate-400">
          {member.description}
        </p>

        {/* Responsibilities */}
        <div className="mt-5 border-t border-slate-800 pt-4">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Responsibilities
          </p>

          <div className="flex flex-wrap gap-2">
            {member.responsibilities.map((responsibility) => (
              <span
                key={responsibility}
                className="rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1.5 text-[11px] text-slate-300 transition-all duration-300 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-300"
              >
                {responsibility}
              </span>
            ))}
          </div>
        </div>

        {/* Leader social links */}
        {member.isLeader && (
          <div className="mt-5 flex items-center gap-3 border-t border-slate-800 pt-4">
            {personalLinks.map((social) => {
              const SocialIcon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} profile`}
                  title={social.name}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-transparent ${social.color}`}
                >
                  <SocialIcon size={17} />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </motion.article>
  );
};

// ======================================================
// MAIN ABOUT US COMPONENT
// ======================================================

const AboutUs = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen overflow-hidden bg-[#071426] font-sans">

      {/* ==================================================
          HERO SECTION
      ================================================== */}

      <section className="relative isolate overflow-hidden bg-[#071426] px-4 py-24 sm:py-32">

        {/* Background decorations */}
        <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-blue-600/20 blur-[140px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:55px_55px]" />

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-5xl text-center"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-2.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/20">
            <Sparkles size={16} className="text-cyan-400" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              Introducing Team {projectInfo.team}
            </span>
          </div>

          {/* Project logo / icon */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -8, 0] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] border border-blue-400/30 bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-2xl shadow-blue-500/30 transition-transform duration-300 hover:rotate-6 hover:scale-110"
          >
            <Rocket size={45} strokeWidth={1.6} />
          </motion.div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
            {projectInfo.team} Presents
          </p>

          <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
              {projectInfo.name}
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            {projectInfo.description}
          </p>

          <h2 className="mt-6 text-lg font-semibold text-white sm:text-xl">
            {projectInfo.tagline}
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/send-percel"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30"
            >
              Get Started
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="#our-team"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-slate-800"
            >
              Meet Our Team
              <Users size={18} />
            </a>
          </div>
        </motion.div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-[#071426] to-transparent" />
      </section>

      {/* ==================================================
          PROJECT SNAPSHOT
      ================================================== */}

      <section className="relative px-4 pb-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">

          {projectHighlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className="group rounded-2xl border border-slate-800 bg-slate-900/80 p-6 text-center shadow-lg transition-all duration-300 hover:border-blue-500/40 hover:bg-slate-900 hover:shadow-blue-500/10"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  {item.value}
                </h3>

                <p className="mt-1 text-xs font-medium uppercase tracking-widest text-slate-500">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ==================================================
          MISSION & VISION
      ================================================== */}

      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">

          <SectionHeader
            eyebrow="Our Purpose"
            title="Why We Are"
            highlight="Building Zap Shift"
            description="Every meaningful project begins with a clear purpose, a shared vision, and a commitment to solving real problems."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {missionVision.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: index === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -7 }}
                  className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0D1B2E] p-8 shadow-lg transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 sm:p-10"
                >
                  <span className="absolute right-6 top-3 text-7xl font-black text-white/[0.025] transition-colors duration-300 group-hover:text-blue-400/[0.08]">
                    {item.number}
                  </span>

                  <div className={`mb-7 flex h-16 w-16 items-center justify-center rounded-2xl ${item.bg} ${item.color} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon size={32} />
                  </div>

                  <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-blue-300">
                    {item.title}
                  </h3>

                  <p className="mt-5 text-sm leading-8 text-slate-400">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          CORE VALUES
      ================================================== */}

      <section className="bg-[#0A192C] px-4 py-20">
        <div className="mx-auto max-w-6xl">

          <SectionHeader
            eyebrow="What Drives Us"
            title="Our Core"
            highlight="Values"
            description="The principles that guide our decisions, teamwork, and commitment to building a better experience."
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {coreValues.map((value) => {
              const Icon = value.icon;

              return (
                <motion.article
                  key={value.title}
                  variants={shouldReduceMotion ? {} : fadeUpVariants}
                  whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                  className="group rounded-2xl border border-slate-800 bg-[#0D1B2E] p-7 text-center transition-all duration-300 hover:border-blue-500/40 hover:bg-[#11233B] hover:shadow-xl hover:shadow-blue-500/5"
                >
                  <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${value.bg} ${value.color} transition-all duration-500 group-hover:rotate-6 group-hover:scale-110`}>
                    <Icon size={30} />
                  </div>

                  <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-cyan-300">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {value.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==================================================
          HOW IT WORKS
      ================================================== */}

      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">

          <SectionHeader
            eyebrow="Simple Process"
            title="How It"
            highlight="Works"
            description="A simple journey designed to make parcel delivery easier and more convenient."
          />

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="absolute left-[16.5%] right-[16.5%] top-10 hidden h-px border-t border-dashed border-blue-500/40 lg:block" />

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-8 md:grid-cols-3"
            >
              {workingSteps.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.step}
                    variants={shouldReduceMotion ? {} : fadeUpVariants}
                    whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                    className="group relative rounded-3xl border border-slate-800 bg-[#0D1B2E] p-8 text-center transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5"
                  >
                    <div className="relative z-10 mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-blue-600 group-hover:text-white">
                      <Icon size={32} />

                      <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0D1B2E] bg-cyan-400 text-xs font-black text-slate-950">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-300">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================================================
          OUR TEAM
      ================================================== */}

      <section id="our-team" className="bg-[#0A192C] px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">

          <SectionHeader
            eyebrow="The People Behind The Project"
            title="Meet Team"
            highlight="SIX_ZERO"
            description="Six members. Different responsibilities. One shared goal. Meet the people working together to bring Zap Shift to life."
          />

          {/* Team identity */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 via-slate-900 to-cyan-500/10 p-6 sm:flex-row"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20">
                <Users size={28} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
                  Project Team
                </p>

                <h3 className="mt-1 text-xl font-extrabold text-white">
                  SIX_ZERO
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              <span className="text-xs font-semibold text-slate-300">
                06 Members · One Team
              </span>
            </div>
          </motion.div>

          {/* Team grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {teamMembers.map((member, index) => (
              <TeamMemberCard
                key={member.name}
                member={member}
                index={index}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </motion.div>

          {/* Team closing message */}
          <div className="mt-12 text-center">
            <p className="text-sm font-medium text-slate-400">
              Great things happen when people work together.
            </p>

            <p className="mt-2 text-lg font-bold text-white">
              One Team. One Vision. <span className="text-cyan-400">SIX_ZERO.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================
          FINAL CTA
      ================================================== */}

      <section className="px-4 py-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-blue-400/20 bg-gradient-to-br from-blue-700 via-blue-800 to-[#0D1B2E] px-7 py-14 text-center shadow-2xl shadow-blue-900/20 sm:px-12"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-300/10 blur-[90px]" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-md transition-transform duration-300 hover:rotate-6 hover:scale-110">
              <Rocket size={32} />
            </div>

            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Experience
              <br />
              <span className="text-cyan-300">Zap Shift?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-blue-100/80 sm:text-base">
              Explore our platform and discover a simpler,
              more convenient way to manage deliveries.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/send-percel"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-blue-700 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-50 hover:shadow-xl"
              >
                Get Started
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
              >
                Contact Us
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ==================================================
          PERSONAL SOCIAL LINKS
      ================================================== */}

      <footer className="border-t border-slate-800 bg-[#050F1D] px-4 py-12">
        <div className="mx-auto max-w-6xl">

          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-black tracking-tight text-white">
                Zap<span className="text-cyan-400">Shift</span>
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                Developed by Team SIX_ZERO
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap justify-center gap-3">
              {personalLinks.map((social) => {
                const SocialIcon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${social.name} profile`}
                    title={social.name}
                    className="group flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white"
                  >
                    <SocialIcon
                      size={18}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />

                    <span className="text-xs font-semibold">
                      {social.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-7 text-center">
            <p className="text-xs leading-6 text-slate-500">
              © {new Date().getFullYear()} Zap Shift · Team SIX_ZERO.
              All rights reserved.
            </p>

            <p className="mt-2 text-xs text-slate-600">
              Built with creativity, collaboration, and technology.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default AboutUs;
