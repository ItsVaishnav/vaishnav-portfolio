import { motion } from "framer-motion";
import { FiSmartphone, FiDatabase, FiZap, FiAward, FiTarget, FiCpu, FiCheckSquare, FiBriefcase } from "react-icons/fi";
import { FaGraduationCap, FaBriefcase, FaTrophy } from "react-icons/fa";
import profile from "../assets/profile.jpg";

export default function About() {
  const stats = [
    { label: "Professional Exp.", value: "1+ Yr", detail: "Software Developer", icon: <FiBriefcase /> },
    { label: "Internship Exp.", value: "6 Mos", detail: "Velopace Tech (MERN)", icon: <FiSmartphone /> },
    { label: "Core Tech Stack", value: "12+", detail: "Java, Spring, React, SQL", icon: <FiZap /> },
    { label: "Awards & Honors", value: "05+", detail: "1st Prize Coding Competitions", icon: <FiAward /> },
  ];

  const pillars = [
    {
      icon: <FiTarget size={24} className="text-blue-600 dark:text-blue-400" />,
      title: "Full-Stack System Engineering",
      desc: "Architecting end-to-end applications from responsive React.js and React Native user interfaces down to secure, high-throughput Spring Boot and Node.js backend microservices."
    },
    {
      icon: <FiCpu size={24} className="text-indigo-600 dark:text-indigo-400" />,
      title: "Data Modeling & Security",
      desc: "Designing resilient relational and document schemas across PostgreSQL, MySQL, and MongoDB with strict role-based access control (RBAC), JWT authentication, and optimized query pipelines."
    },
    {
      icon: <FiCheckSquare size={24} className="text-emerald-600 dark:text-emerald-400" />,
      title: "Competitive Problem Solving",
      desc: "Proven competitive programming proficiency—securing 1st Prize at university-level coding competitions (BDC Patan 2024, DG Satara 2023) and multiple technical runner-up awards."
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50/70 dark:bg-[#07090e] transition-colors duration-300 relative overflow-hidden">

      {/* Decorative backdrop glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-blue-200/80 dark:border-blue-900/60">
            About Vaishnav
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineering Precision, <span className="text-gradient">Real-World Impact</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-base">
            Software developer specialized in enterprise Java microservices, modern JavaScript frameworks, and full-stack application development.
          </p>
        </div>

        {/* Top Grid: Profile Card & Biography */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Profile Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-4 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-xl"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={profile}
                  alt="Vaishnav Ghadge"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />

                {/* Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-white flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold leading-tight">Vaishnav Ghadge</div>
                    <div className="text-[10px] text-slate-300 leading-tight">Full Stack Developer</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                    <span>Pune, IN</span>
                  </div>
                </div>
              </div>

              {/* Quick Tags under Photo */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 px-1">
                <span className="flex items-center gap-1.5">
                  <FaGraduationCap className="text-blue-600 dark:text-blue-400" /> MCA (CGPA: 8.50)
                </span>
                <span className="flex items-center gap-1.5">
                  <FaBriefcase className="text-indigo-600 dark:text-indigo-400" /> Krutikalpa Solutions
                </span>
              </div>
            </motion.div>
          </div>

          {/* Biography Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-700 dark:text-slate-300 text-base leading-relaxed">
              <p>
                I am a <strong className="text-slate-900 dark:text-white font-semibold">Full Stack Developer & Software Engineer</strong> based in Pune, India. With <strong className="text-blue-600 dark:text-blue-400 font-semibold">1+ year of professional experience</strong> and <strong className="text-blue-600 dark:text-blue-400 font-semibold">6 months of internship experience</strong>, I specialize in designing, developing, and maintaining high-performance software applications.
              </p>

              <p>
                Currently at <strong className="text-slate-900 dark:text-white font-semibold">Krutikalpa Solutions</strong> (formerly SPW Healthcare Innovations), I engineer full-stack web and mobile applications utilizing <strong className="text-slate-900 dark:text-white font-semibold">React.js, React Native, Java, Spring Boot, Node.js, and Express.js</strong>. My work involves designing secure RESTful APIs, managing PostgreSQL database operations, and implementing multi-role workflows with role-based access control (RBAC).
              </p>

              <p>
                Previously, as a <strong className="text-slate-900 dark:text-white font-semibold">Software Development Intern at Velopace Tech</strong>, I contributed to the Delta School ERP platform using the MERN stack (MongoDB, Express.js, React.js, Node.js), creating modular UI components and core authorization logic.
              </p>

              <p>
                I am pursuing my <strong className="text-slate-900 dark:text-white font-semibold">Master of Computer Applications (MCA)</strong> at Savitribai Phule Pune University (Zeal Education Society, CGPA 8.50), backed by a Bachelor of Computer Applications (BCA, 82.36%) from Shivaji University.
              </p>
            </div>

            {/* Core Competencies Checklist */}
            <div className="pt-2 grid sm:grid-cols-2 gap-3 text-sm font-medium text-slate-800 dark:text-slate-200">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                <span>Spring Boot & Node.js REST APIs</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                <span>React.js & React Native Mobile Apps</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:cyan-400" />
                <span>PostgreSQL, MongoDB & MySQL</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                <span>Authentication, RBAC & Security</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics / Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="p-3 w-fit rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xl mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {stat.detail}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Strategic Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="p-7 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="p-3 w-fit rounded-xl bg-slate-100 dark:bg-slate-800 mb-5">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
