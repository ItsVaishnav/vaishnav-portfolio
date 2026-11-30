import { motion } from "framer-motion";
import {
  FaJava, FaReact, FaDatabase, FaGitAlt,
  FaNodeJs, FaHtml5, FaCss3Alt, FaPython
} from "react-icons/fa";
import {
  SiJavascript, SiPostman, SiMongodb, SiMysql,
  SiSpringboot, SiExpress, SiTailwindcss, SiPostgresql, SiBootstrap, SiVite
} from "react-icons/si";
import { FiCode, FiServer, FiSmartphone, FiDatabase, FiTool, FiShield } from "react-icons/fi";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: <FiCode className="text-blue-600 dark:text-blue-400" size={20} />,
    description: "Strong foundation in object-oriented programming, data structures, and typed logic.",
    skills: [
      { name: "Java", icon: <FaJava className="text-red-500" /> },
      { name: "JavaScript", icon: <SiJavascript className="text-amber-500" /> },
      { name: "Python", icon: <FaPython className="text-sky-500" /> },
      { name: "C / C++", icon: <FiCode className="text-indigo-400" /> },
    ],
  },
  {
    title: "Backend Technologies",
    icon: <FiServer className="text-indigo-600 dark:text-indigo-400" size={20} />,
    description: "Enterprise microservices, robust RESTful APIs, and secure server applications.",
    skills: [
      { name: "Spring Boot", icon: <SiSpringboot className="text-emerald-500" /> },
      { name: "Node.js", icon: <FaNodeJs className="text-emerald-600" /> },
      { name: "Express.js", icon: <SiExpress className="text-slate-600 dark:text-slate-300" /> },
      { name: "JSP", icon: <FaJava className="text-red-400" /> },
      { name: "RESTful APIs", icon: <SiPostman className="text-orange-500" /> },
    ],
  },
  {
    title: "Frontend & Mobile",
    icon: <FiSmartphone className="text-cyan-600 dark:text-cyan-400" size={20} />,
    description: "Responsive web interfaces, cross-platform mobile apps, and modern build tooling.",
    skills: [
      { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
      { name: "React Native", icon: <FaReact className="text-sky-500" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
      { name: "Vite", icon: <SiVite className="text-purple-400" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-500" /> },
      { name: "HTML5 / CSS3", icon: <FaHtml5 className="text-orange-500" /> },
    ],
  },
  {
    title: "Databases & Management",
    icon: <FiDatabase className="text-emerald-600 dark:text-emerald-400" size={20} />,
    description: "Relational modeling, document databases, data integrity, and optimized querying.",
    skills: [
      { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-600" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-emerald-500" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },
      { name: "Oracle SQL", icon: <FaDatabase className="text-red-500" /> },
    ],
  },
  {
    title: "Development Tools",
    icon: <FiTool className="text-amber-600 dark:text-amber-400" size={20} />,
    description: "Version control, automated API testing, package management, and build suites.",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
      { name: "GitHub", icon: <FaGitAlt className="text-slate-700 dark:text-slate-200" /> },
      { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
      { name: "Maven", icon: <FiTool className="text-red-500" /> },
      { name: "npm", icon: <FiTool className="text-red-600" /> },
    ],
  },
  {
    title: "Core Competencies",
    icon: <FiShield className="text-purple-600 dark:text-purple-400" size={20} />,
    description: "Architectural design patterns, security enforcement, and end-to-end integration.",
    skills: [
      { name: "Full Stack Dev", icon: <FiCode className="text-blue-500" /> },
      { name: "Database Design", icon: <FaDatabase className="text-indigo-400" /> },
      { name: "Authentication / JWT", icon: <FiShield className="text-emerald-500" /> },
      { name: "RBAC Security", icon: <FiShield className="text-purple-500" /> },
      { name: "API Integration", icon: <SiPostman className="text-amber-500" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-[#07090e] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-blue-200/80 dark:border-blue-900/60">
            Technical Arsenal
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical <span className="text-gradient">Skills & Competencies</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-base">
            Verified technical toolset from my professional CV, utilized across enterprise projects and production deployments.
          </p>
        </div>

        {/* Skill Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-7 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/40 transition-all duration-300 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm">
                    {group.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
                  {group.description}
                </p>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-xs hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
                  >
                    <span className="text-sm">{skill.icon}</span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
