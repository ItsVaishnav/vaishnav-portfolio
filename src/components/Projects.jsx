import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FiFolder, FiLayers, FiCpu } from "react-icons/fi";

const featured = [
  {
    key: "campusos",
    title: "CampusOS",
    subtitle: "AI-Integrated Campus ERP Platform",
    category: "Enterprise ERP Platform",
    description: "An AI-integrated enterprise ERP platform designed to streamline academic and administrative management. Features automated question paper generation with AI assistance, comprehensive student lifecycle tracking, and strict role-based access control (RBAC).",
    tech: ["Spring Boot", "React.js", "React Native", "PostgreSQL", "REST APIs", "AI Integration"],
    role: "Full Stack Developer",
    githubUrl: "https://github.com/ItsVaishnav/CampusOS",
    liveUrl: null,
    status: "Active Production"
  },
  {
    key: "mejwani",
    title: "Mejwani",
    subtitle: "Food Business Management Platform",
    category: "Full-Stack Web Platform",
    description: "A comprehensive digital management solution engineered for food business operations. Covers menu customization, customer order tracking, real-time transaction processing workflows, and responsive analytical dashboards.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "RESTful APIs", "Tailwind CSS"],
    role: "Full Stack Developer",
    githubUrl: "https://github.com/ItsVaishnav",
    liveUrl: null,
    status: "Completed"
  },
  {
    key: "time",
    title: "Time Table Scheduler",
    subtitle: "Algorithmic Collision Detection Engine",
    category: "Academic Automation",
    description: "An automated academic scheduling system engineered to eliminate faculty and classroom conflicts using custom collision-detection algorithms. Automatically optimizes timetable generation and prevents schedule overlaps.",
    tech: ["Java", "JSP", "Oracle SQL", "Bootstrap", "Algorithms"],
    role: "Lead Developer",
    githubUrl: "https://github.com/ItsVaishnav/Time-Table-Scheduler",
    liveUrl: null,
    status: "Completed"
  },
  {
    key: "delta",
    title: "Delta School ERP",
    subtitle: "Modular Institutional Management Ecosystem",
    category: "MERN Stack Platform",
    description: "A comprehensive institutional ERP engineered to manage school admissions, attendance, fee registers, and gradebooks. Features reusable React components, Express API services, and granular role authorization.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "RBAC", "Tailwind CSS"],
    role: "Full Stack Developer",
    githubUrl: "https://github.com/ItsVaishnav",
    liveUrl: null,
    status: "Completed"
  },
];

export default function Projects() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users/ItsVaishnav/repos")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data);
        }
      })
      .catch(() => setRepos([]));
  }, []);

  const getRepoData = (key) => {
    return repos.find((r) => r.name.toLowerCase().includes(key.toLowerCase()));
  };

  return (
    <section id="projects" className="py-24 bg-slate-50/70 dark:bg-[#07090e] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-blue-200/80 dark:border-blue-900/60">
            Selected Work
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Key <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-base">
            Enterprise platforms, business ERPs, and full-stack solutions built to solve real operational bottlenecks.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {featured.map((proj, i) => {
            const repoData = getRepoData(proj.key);
            const githubLink = repoData?.html_url || proj.githubUrl;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col justify-between p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-xl hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  {/* Card Header Top */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60">
                      {proj.category}
                    </span>

                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded">
                      {proj.role}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {proj.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 mb-4">
                    {proj.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {proj.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {proj.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                    <span>{proj.status}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all"
                    >
                      <FaGithub size={14} />
                      <span>Code Repository</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
