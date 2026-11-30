import { motion } from "framer-motion";
import { FaEnvelope, FaDownload, FaArrowRight } from "react-icons/fa";
import { FiSend } from "react-icons/fi";

export default function CallToAction({ onOpenResume }) {
  return (
    <section className="py-20 bg-slate-50/70 dark:bg-[#07090e] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 p-10 sm:p-14 text-white shadow-2xl shadow-blue-500/20">

          {/* Subtle Ambient Background circles */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-cyan-400/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md">
              Available For Strategic Roles
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Ready to Architect Something Impactful Together?
            </h2>

            <p className="mt-4 text-blue-100 text-base sm:text-lg leading-relaxed">
              Seeking high-impact Software Engineering & Full-Stack developer roles. Let's discuss technical architectures, product goals, or team fit.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-blue-50 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <FiSend size={15} className="text-blue-600" />
                <span>Get In Touch</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-md hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <FaDownload size={13} />
                <span>View & Download CV</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
