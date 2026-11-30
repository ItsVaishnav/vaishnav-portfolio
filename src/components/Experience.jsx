import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin, Building2 } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "Krutikalpa Solutions",
      subInfo: "Formerly SPW Healthcare Innovations",
      role: "Software Developer",
      location: "Pune, India",
      duration: "Nov 2025 — Present",
      type: "Full-Time Software Development",
      description: [
        "Develop and maintain production full-stack web and mobile applications using React.js, React Native, Java, Spring Boot, Node.js, and Express.js.",
        "Design and integrate RESTful APIs, backend microservices, and high-performance database operations with PostgreSQL and other databases.",
        "Develop responsive user interfaces and implement complex multi-role application workflows for business and healthcare operations.",
        "Implement authentication, authorization, role-based access control (RBAC), and secure API workflows to safeguard sensitive data.",
        "Collaborate actively with development teams on debugging, testing, code integration, and deployment to maintain application reliability."
      ],
      skills: ["Java", "Spring Boot", "React.js", "React Native", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "RBAC", "Git"]
    },
    {
      company: "Velopace Tech",
      subInfo: "Software Development Internship",
      role: "Software Development Intern",
      location: "Pune, India",
      duration: "May 2025 — Nov 2025",
      type: "6-Month Core Engineering Internship",
      description: [
        "Contributed to 'Delta School ERP' platform development using the full MERN stack (MongoDB, Express.js, React.js, and Node.js).",
        "Engineered reusable, high-performance React components, robust backend API controllers, and database query integrations.",
        "Implemented user authorization, granular role-based access control (RBAC), and administrative application workflows.",
        "Participated in agile code reviews, integration testing, and feature enhancements to deliver scalable educational software."
      ],
      skills: ["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "ERP Systems", "Agile"]
    },
    {
      company: "Freelance Full Stack Developer",
      subInfo: "Independent Client Solutions",
      role: "Full Stack Developer",
      location: "Pune, India",
      duration: "2024 — Present",
      type: "Custom Application Engineering",
      description: [
        "Developed bespoke software solutions based on functional client specifications, covering full lifecycle from architecture to deployment.",
        "Architected clean database schemas, responsive user interfaces, and automated backend data synchronization.",
        "Managed end-to-end development, hosting configurations, client demonstrations, and post-launch maintenance."
      ],
      skills: ["Full Stack Development", "API Integrations", "Database Architecture", "Deployment", "Custom Web Solutions"]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-slate-50/70 dark:bg-[#07090e] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-blue-200/80 dark:border-blue-900/60">
            Professional Experience
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Work <span className="text-gradient">History</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-base">
            Hands-on track record building production full-stack systems, RESTful microservices, and enterprise applications.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="p-8 sm:p-10 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md hover:border-blue-500/40 transition-all duration-300"
            >
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60">
                      <Building2 size={12} />
                      {exp.company}
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-md">
                      {exp.type}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white pt-1">
                    {exp.role}
                  </h3>

                  {exp.subInfo && (
                    <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {exp.subInfo}
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <MapPin size={13} className="text-blue-600 dark:text-blue-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-slate-700 self-start">
                  <Calendar size={13} className="text-blue-600 dark:text-blue-400" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              {/* Responsibilities & Achievements */}
              <div className="py-6 space-y-3">
                {exp.description.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              {/* Skill Tags */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Technologies & Competencies
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-300 border border-slate-200/60 dark:border-slate-700/60 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
