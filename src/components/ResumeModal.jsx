import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiPrinter, FiDownload, FiExternalLink, FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin } from "react-icons/fi";

export default function ResumeModal({ isOpen, onClose }) {
  const [role, setRole] = useState("fullstack"); // "fullstack" or "software"
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const resetScroll = () => {
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
        }
      };
      resetScroll();
      const id1 = requestAnimationFrame(resetScroll);
      const id2 = setTimeout(resetScroll, 20);
      const id3 = setTimeout(resetScroll, 80);
      return () => {
        cancelAnimationFrame(id1);
        clearTimeout(id2);
        clearTimeout(id3);
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen, role]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentPdfUrl = role === "fullstack" 
    ? "/Vaishnav_Ghadge_FullStack_Resume.pdf?v=2" 
    : "/Vaishnav_Ghadge_SoftwareEngineer_Resume.pdf?v=2";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-2 sm:p-6 overflow-hidden bg-slate-950/80 backdrop-blur-md">
        
        {/* Backdrop click to close */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh] z-10"
        >
          {/* Modal Header Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
            
            {/* Version Switcher Tabs */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold shadow-xs">
              <button
                onClick={() => setRole("fullstack")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  role === "fullstack"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Full Stack CV
              </button>
              <button
                onClick={() => setRole("software")}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  role === "software"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Software Engineer CV
              </button>
            </div>

            {/* Actions: Download, Open PDF, Print, Close */}
            <div className="flex items-center gap-2">
              <a
                href={currentPdfUrl}
                download={role === "fullstack" ? "Vaishnav_Ghadge_FullStack_Resume.pdf" : "Vaishnav_Ghadge_SoftwareEngineer_Resume.pdf"}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <FiDownload size={13} />
                <span>Download PDF</span>
              </a>

              <a
                href={currentPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all"
              >
                <FiExternalLink size={13} />
                <span>Open in Tab</span>
              </a>

              <button
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all cursor-pointer"
              >
                <FiPrinter size={13} />
                <span>Print</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>

          {/* Document Sheet Viewer Container with Guaranteed Top Scroll */}
          <div 
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-100 dark:bg-slate-950 flex justify-center"
          >
            <div className="w-full max-w-[760px] bg-white text-slate-900 p-8 sm:p-11 rounded-xl shadow-md border border-slate-200 font-sans text-xs leading-relaxed select-text print:p-0 print:shadow-none print:border-none print:max-w-none">
              
              {/* Top Header */}
              <div className="pb-3 border-b-2 border-blue-600">
                <div className="text-2xl font-black text-slate-900 tracking-tight">
                  VAISHNAV GHADGE
                </div>
                <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mt-0.5">
                  {role === "fullstack" ? "Full Stack Developer" : "Software Engineer"}
                </div>
                
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <FiMapPin size={11} className="text-blue-600 shrink-0" />
                    Pune, Maharashtra, India
                  </span>
                  <span className="text-slate-400">|</span>
                  <span className="flex items-center gap-1.5">
                    <FiPhone size={11} className="text-blue-600 shrink-0" />
                    +91 7218329602
                  </span>
                  <span className="text-slate-400">|</span>
                  <span className="flex items-center gap-1.5">
                    <FiMail size={11} className="text-blue-600 shrink-0" />
                    vaishnavghadge99@gmail.com
                  </span>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-x-3 text-[11px] text-slate-600">
                  <a href="https://linkedin.com/in/vaishnav-ghadge" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:underline">
                    <FiLinkedin size={11} /> linkedin.com/in/vaishnav-ghadge
                  </a>
                  <span className="text-slate-400">|</span>
                  <a href="https://vaishnav-portfolio-tau.vercel.app/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:underline">
                    <FiGlobe size={11} /> vaishnav-portfolio-tau.vercel.app
                  </a>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-800 border-b border-blue-500/40 pb-1 mb-2">
                  Professional Summary
                </div>
                <p className="text-[11px] text-slate-700 leading-relaxed text-justify">
                  {role === "fullstack"
                    ? "Full Stack Developer with 1+ year of professional experience and 6 months of internship experience in developing web and mobile applications. Skilled in Java, Spring Boot, Node.js, Express.js, React.js, React Native, and database management. Experienced in developing RESTful APIs, responsive user interfaces, database integrations, authentication, role-based access control (RBAC), and scalable software applications."
                    : "Software Engineer with 1+ year of professional experience and 6 months of internship experience in designing, developing, and maintaining software applications. Strong foundation in Java, JavaScript, object-oriented programming, backend development, database management, and RESTful API development. Experienced in building backend services, implementing application security, integrating databases, and developing scalable web and mobile solutions."
                  }
                </p>
              </div>

              {/* Technical Skills with Clean Hanging Alignment & Rounded Dots */}
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-800 border-b border-blue-500/40 pb-1 mb-2">
                  Technical Skills
                </div>
                <div className="space-y-1 text-[11px] text-slate-700">
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">Frontend:</strong> React.js, React Native, Vite, JavaScript, HTML5, CSS3, Bootstrap, Tailwind CSS</div>
                  </div>
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">Backend:</strong> Java, Spring Boot, Node.js, Express.js, JSP, RESTful APIs</div>
                  </div>
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">Databases:</strong> PostgreSQL, MongoDB, MySQL, Oracle SQL</div>
                  </div>
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">Languages:</strong> Java, JavaScript, Python, C, C++</div>
                  </div>
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">Development Tools:</strong> Git, GitHub, Postman, Maven, npm</div>
                  </div>
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">Core Competencies:</strong> Full Stack Development, API Integration, Database Design, Authentication, RBAC, Responsive UI Development, Mobile Engineering</div>
                  </div>
                </div>
              </div>

              {/* Professional Experience */}
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-800 border-b border-blue-500/40 pb-1 mb-2.5">
                  Professional Experience
                </div>
                
                {/* Krutikalpa */}
                <div className="space-y-1 mb-3">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-[11px]">Software Developer <span className="font-normal text-slate-600">| Krutikalpa Solutions (Formerly SPW Healthcare)</span></span>
                    <span className="text-[10px] font-semibold text-slate-600">Pune, India | Nov 2025 - Present</span>
                  </div>
                  <div className="space-y-0.5 text-[10.5px] text-slate-700">
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Develop and maintain full-stack web and mobile applications using React.js, React Native, Java, Spring Boot, Node.js, and Express.js.</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Design and integrate RESTful APIs, backend services, and database operations using PostgreSQL and other relational databases.</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Develop responsive user interfaces and implement multi-role application workflows to optimize business processes.</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Implement secure authentication, authorization, role-based access control (RBAC), and protected API workflows.</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Collaborate with development teams on debugging, testing, integration, and deployment to guarantee 99.9% application uptime.</span>
                    </div>
                  </div>
                </div>

                {/* Velopace */}
                <div className="space-y-1 mb-3">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-[11px]">Software Development Intern <span className="font-normal text-slate-600">| Velopace Tech</span></span>
                    <span className="text-[10px] font-semibold text-slate-600">Pune, India | May 2025 - Nov 2025</span>
                  </div>
                  <div className="space-y-0.5 text-[10.5px] text-slate-700">
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Contributed to Delta School ERP development using the MERN stack (MongoDB, Express.js, React.js, and Node.js).</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Developed reusable React components, backend features, and database query integrations.</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Worked on user authorization, role-based access control (RBAC), and application workflows.</span>
                    </div>
                  </div>
                </div>

                {/* Freelance */}
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-bold text-slate-900 text-[11px]">Freelance Full Stack Developer <span className="font-normal text-slate-600">| Independent Projects</span></span>
                    <span className="text-[10px] font-semibold text-slate-600">Pune, India | 2024 - Present</span>
                  </div>
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start text-[10.5px] text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <span>Developed customized software solutions covering end-to-end frontend, backend, database integration, testing, and deployment.</span>
                  </div>
                </div>
              </div>

              {/* Key Projects */}
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-800 border-b border-blue-500/40 pb-1 mb-2">
                  Key Projects
                </div>
                
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900 text-[11px]">CampusOS | AI-Integrated Campus ERP Platform</span>
                      <span className="text-[10px] text-slate-500 font-medium">React.js, Spring Boot, PostgreSQL</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start text-[10.5px] text-slate-700 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Enterprise ERP platform automating academic and administrative operations with AI-assisted question paper generation and RBAC.</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900 text-[11px]">Mejwani | Food Business Management Platform</span>
                      <span className="text-[10px] text-slate-500 font-medium">React.js, Node.js, Express, MongoDB</span>
                    </div>
                    <div className="grid grid-cols-[14px_1fr] gap-1 items-start text-[10.5px] text-slate-700 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                      <span>Digital management platform for food operations, covering menu catalogs, customer order tracking, and transaction workflows.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-800 border-b border-blue-500/40 pb-1 mb-2">
                  Education
                </div>
                <div className="space-y-1 text-[10.5px] text-slate-700">
                  <div className="flex justify-between items-baseline">
                    <span><strong className="text-slate-900 font-bold">Master of Computer Applications (MCA)</strong> - Savitribai Phule Pune University (Zeal Education Society)</span>
                    <span className="font-semibold text-slate-800 text-[10px]">CGPA: 8.50 | 2024 - 2026</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span><strong className="text-slate-900 font-bold">Bachelor of Computer Applications (BCA)</strong> - Shivaji University</span>
                    <span className="font-semibold text-slate-800 text-[10px]">82.36% (Distinction) | 2021 - 2024</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span><strong className="text-slate-900 font-bold">Higher Secondary Certificate (HSC - 12th)</strong> - Maharashtra State Board</span>
                    <span className="font-semibold text-slate-800 text-[10px]">90.50% | 2019 - 2021</span>
                  </div>
                </div>
              </div>

              {/* Awards & Achievements */}
              <div className="mt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-800 border-b border-blue-500/40 pb-1 mb-2">
                  Awards & Achievements
                </div>
                <div className="space-y-0.5 text-[10.5px] text-slate-700">
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">1st Prize: Coding Competition</strong> - BDC College, Patan (2024) and DG College, Satara (2023).</div>
                  </div>
                  <div className="grid grid-cols-[14px_1fr] gap-1 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1.5" />
                    <div><strong className="font-bold text-slate-900">Runner-up: Technical Competitions</strong> - KBP College, YC College, and Yashodha Technical Campus (2023 - 2024).</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}