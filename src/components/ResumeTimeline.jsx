import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, BookOpen, CheckCircle2, Trophy, Medal, Download, Eye } from "lucide-react";

export default function ResumeTimeline({ onOpenResume }) {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Savitribai Phule Pune University (Zeal Education Society, Pune)",
      duration: "2024 — 2026",
      score: "CGPA: 8.50",
      status: "Currently Pursuing",
      details: "Advanced curriculum focusing on Enterprise Java, Distributed Web Systems, Relational & NoSQL Database Design, and Cloud Application Architecture.",
      highlights: ["Enterprise Java & Spring Boot", "Cloud & Microservices", "Full-Stack Development"]
    },
    {
      degree: "Bachelor of Computer Application (BCA)",
      institution: "Shivaji University",
      duration: "2021 — 2024",
      score: "82.36% (Distinction)",
      status: "Graduated with Distinction",
      details: "Comprehensive academic foundation in Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems (DBMS), and Web Technologies.",
      highlights: ["Data Structures & Algorithms", "Relational Database Design", "Web Engineering"]
    },
    {
      degree: "Higher Secondary Certificate (HSC - 12th)",
      institution: "Maharashtra State Board",
      duration: "2019 — 2021",
      score: "90.50%",
      status: "First Class with Distinction",
      details: "Strong academic foundation in Mathematics, Sciences, and Computer Fundamentals.",
      highlights: ["Mathematics & Science", "Academic Excellence"]
    }
  ];

  const awards = [
    {
      title: "1st Prize: Coding Competition",
      location: "BDC College, Patan (2024) & DG College, Satara (2023)",
      desc: "Champion in speed programming, algorithmic logic, and data structure problem solving."
    },
    {
      title: "Runner-up: Technical Competitions",
      location: "KBP College, YC College & Yashodha Technical Campus (2023–2024)",
      desc: "Top placement across regional university technical symposiums and debugging challenges."
    }
  ];

  return (
    <section id="education" className="py-24 bg-white dark:bg-[#07090e] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-blue-200/80 dark:border-blue-900/60">
            Education & Honors
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Academic <span className="text-gradient">Credentials & Awards</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-2xl text-base">
            Formal qualifications, strong academic performance, and competitive coding recognitions.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Education Cards */}
          <div className="lg:col-span-8 space-y-6">
            {education.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/40 transition-all duration-300 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-md border border-blue-200/60 dark:border-blue-800/60">
                          {item.status}
                        </span>
                        <span className="inline-block text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-200/60 dark:border-emerald-800/60">
                          {item.score}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">
                        {item.degree}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm font-medium flex items-center gap-1.5 mt-1">
                        <BookOpen size={14} className="text-slate-400" /> {item.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 font-semibold text-xs bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700 w-fit shrink-0">
                    <Calendar size={13} className="text-blue-600 dark:text-blue-400" /> {item.duration}
                  </div>
                </div>

                <p className="mt-5 text-slate-600 dark:text-slate-400 text-sm leading-relaxed border-t border-slate-200/60 dark:border-slate-800/80 pt-4">
                  {item.details}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      <CheckCircle2 size={12} className="text-emerald-500" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Awards & Honors */}
          <div className="lg:col-span-4 space-y-6">

            {/* Awards Card */}
            <div className="p-7 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl shadow-blue-500/15 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 w-fit rounded-xl bg-white/10 backdrop-blur-md">
                  <Trophy size={24} className="text-amber-300" />
                </div>
                <div>
                  <h3 className="text-base font-bold">Awards & Honors</h3>
                  <div className="text-xs text-blue-100">Competitive Programming</div>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/15">
                {awards.map((award, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                      <Medal size={14} />
                      <span>{award.title}</span>
                    </div>
                    <div className="text-xs font-semibold text-white">
                      {award.location}
                    </div>
                    <div className="text-[11px] text-blue-100 leading-relaxed">
                      {award.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Coursework */}
            <div className="p-7 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider mb-4">
                Core Competency Modules
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "Data Structures & Algorithms",
                  "Object-Oriented Programming (OOP)",
                  "Database Management Systems",
                  "PostgreSQL & Oracle SQL",
                  "API Design & RBAC",
                  "Mobile UI Development",
                  "Cloud Applications"
                ].map((course) => (
                  <span
                    key={course}
                    className="px-2.5 py-1 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md text-xs font-semibold border border-slate-200 dark:border-slate-700"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Official CV Downloads */}
            <div className="p-7 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                Official CV Downloads (PDF)
              </div>
              <div className="flex flex-col gap-2.5">
                <a
                  href="/Vaishnav_Ghadge_FullStack_Resume.pdf?v=2"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Vaishnav_Ghadge_FullStack_Resume.pdf"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 transition-all shadow-xs"
                >
                  <span>Full Stack Developer CV</span>
                  <Download size={14} className="text-blue-600 dark:text-blue-400" />
                </a>
                <a
                  href="/Vaishnav_Ghadge_SoftwareEngineer_Resume.pdf?v=2"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Vaishnav_Ghadge_SoftwareEngineer_Resume.pdf"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 transition-all shadow-xs"
                >
                  <span>Software Engineer CV</span>
                  <Download size={14} className="text-blue-600 dark:text-blue-400" />
                </a>

                <button
                  onClick={onOpenResume}
                  className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-sm cursor-pointer mt-1"
                >
                  <Eye size={14} />
                  <span>Interactive Online CV (View / Print)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
