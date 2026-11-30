import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowRight, FaDownload, FaEnvelope, FaTerminal, FaCheckCircle, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { FiCode, FiLayers, FiDatabase, FiServer, FiSmartphone } from "react-icons/fi";
import profile from "../assets/profile.jpg";

export default function Hero({ onOpenResume }) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden bg-white dark:bg-[#07090e] transition-colors duration-300">

      {/* Background Ambient Glows & Subtle Tech Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-60 dark:opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Headline & Value Prop */}
          <div className="lg:col-span-7 text-left">

            {/* Status & Role Pill */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-800/60 mb-6 text-xs font-semibold text-blue-700 dark:text-blue-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Full Stack Developer</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-slate-600 dark:text-slate-400 font-normal">Software Engineer</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]"
            >
              Hi, I'm <span className="text-gradient">Vaishnav Ghadge</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-200"
            >
              Engineering Full-Stack Web & Mobile Applications with Java & React.
            </motion.p>

            {/* Body Description based on CV */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl"
            >
              Software Developer with <strong className="text-slate-900 dark:text-white font-semibold">1+ year of professional experience</strong> and <strong className="text-slate-900 dark:text-white font-semibold">6 months internship experience</strong> at Krutikalpa Solutions and Velopace Tech. Skilled in <strong className="text-blue-600 dark:text-blue-400 font-semibold">Java, Spring Boot, React.js, React Native, Node.js, and PostgreSQL</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-200 text-sm"
              >
                <span>View Key Projects</span>
                <FaArrowRight size={13} />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/80 shadow-sm hover:-translate-y-0.5 transition-all duration-200 text-sm cursor-pointer"
              >
                <FaDownload size={13} className="text-blue-600 dark:text-blue-400" />
                <span>View & Download CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-semibold text-sm transition-colors"
              >
                <FaEnvelope size={14} />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Socials & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-6"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                <FaMapMarkerAlt className="text-blue-600 dark:text-blue-400" />
                <span>Pune, Maharashtra, India</span>
              </div>

              <div className="h-3 w-px bg-slate-300 dark:bg-slate-800 hidden sm:block" />

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/ItsVaishnav"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors"
                >
                  <FaGithub size={16} />
                </a>
                <a
                  href="https://linkedin.com/in/vaishnav-ghadge"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors"
                >
                  <FaLinkedin size={16} />
                </a>
                <a
                  href="mailto:vaishnavghadge99@gmail.com"
                  aria-label="Send Email"
                  className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors"
                >
                  <FaEnvelope size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Developer Terminal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs text-slate-300">

              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/90 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block" />
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-sans font-medium">
                  <FaTerminal size={10} className="text-blue-400" />
                  <span>vaishnav@developer:~</span>
                </div>
                <div className="w-12 text-right">
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 font-sans">
                    ONLINE
                  </span>
                </div>
              </div>

              {/* Code / Profile Preview */}
              <div className="p-5 space-y-4 font-mono leading-relaxed bg-[#0b0f19]">

                {/* Profile Snapshot Header */}
                <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80 font-sans">
                  <img
                    src={profile}
                    alt="Vaishnav Ghadge"
                    className="w-10 h-10 rounded-xl object-cover border border-slate-700/80 shadow-xs"
                  />
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>Vaishnav Ghadge</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    </div>
                    <div className="text-[11px] text-slate-400">Software Developer @ Krutikalpa Solutions</div>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500">// Professional Profile & Tech Stack</span>
                  <div className="text-slate-200 mt-1">
                    <span className="text-indigo-400">const</span> <span className="text-cyan-300">engineer</span> = &#123;
                  </div>
                  <div className="pl-4 space-y-1 mt-1 text-slate-300">
                    <div>
                      <span className="text-blue-400">name</span>: <span className="text-emerald-300">"Vaishnav Ghadge"</span>,
                    </div>
                    <div>
                      <span className="text-blue-400">title</span>: <span className="text-emerald-300">"Full Stack Developer"</span>,
                    </div>
                    <div>
                      <span className="text-blue-400">currentRole</span>: <span className="text-emerald-300">"Krutikalpa Solutions"</span>,
                    </div>
                    <div>
                      <span className="text-blue-400">coreLanguages</span>: [
                      <span className="text-amber-300">"Java"</span>, <span className="text-amber-300">"JavaScript"</span>, <span className="text-amber-300">"Python"</span>
                      ],
                    </div>
                    <div>
                      <span className="text-blue-400">frameworks</span>: [
                      <span className="text-amber-300">"Spring Boot"</span>, <span className="text-amber-300">"React.js"</span>, <span className="text-amber-300">"React Native"</span>, <span className="text-amber-300">"Node.js"</span>
                      ],
                    </div>
                    <div>
                      <span className="text-blue-400">databases</span>: [
                      <span className="text-cyan-300">"PostgreSQL"</span>, <span className="text-cyan-300">"MongoDB"</span>, <span className="text-cyan-300">"MySQL"</span>
                      ],
                    </div>
                    <div>
                      <span className="text-blue-400">experience</span>: <span className="text-emerald-400">"1+ Year + 6 Mos Internship"</span>
                    </div>
                  </div>
                  <div className="text-slate-200 mt-1">&#125;;</div>
                </div>

                {/* Quick Execution Status */}
                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="text-blue-400 font-bold">$</span>
                    <span className="text-slate-200">developer-status --verify-credentials</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-sans">
                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
                      <FiServer className="text-blue-400" size={16} />
                      <div>
                        <div className="text-[10px] text-slate-400">Backend APIs</div>
                        <div className="text-xs font-bold text-white">Spring & Node</div>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
                      <FiSmartphone className="text-cyan-400" size={16} />
                      <div>
                        <div className="text-[10px] text-slate-400">Web & Mobile</div>
                        <div className="text-xs font-bold text-white">React & Native</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-emerald-400 pt-1 font-sans">
                    <FaCheckCircle size={11} />
                    <span>MCA Candidate (SPPU) • CGPA 8.50</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
