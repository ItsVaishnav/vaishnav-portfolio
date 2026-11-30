import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaStar, FaCodeBranch, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const ITEMS_PER_PAGE = 6;

const getLanguageColor = (lang) => {
  const colors = {
    Java: "bg-red-500",
    JavaScript: "bg-amber-400",
    TypeScript: "bg-blue-500",
    PHP: "bg-indigo-400",
    HTML: "bg-orange-500",
    CSS: "bg-blue-400",
    Python: "bg-emerald-500",
  };
  return colors[lang] || "bg-slate-400";
};

export default function GitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetch("https://api.github.com/users/ItsVaishnav/repos?per_page=100")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const filtered = data
            .filter((repo) => !repo.fork)
            .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
          setRepos(filtered);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(repos.length / ITEMS_PER_PAGE);
  const currentRepos = repos.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <section id="repos" className="py-24 bg-white dark:bg-[#07090e] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-blue-200/80 dark:border-blue-900/60">
              Open Source
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              GitHub <span className="text-gradient">Activity & Repositories</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-base">
              Synchronized in real-time with my active public repositories on GitHub.
            </p>
          </div>
          
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span>{repos.length} Public Repositories</span>
          </div>
        </div>

        {/* Repos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[360px]">
          <AnimatePresence mode="wait">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="h-44 bg-slate-100 dark:bg-slate-900/60 animate-pulse rounded-2xl border border-slate-200/60 dark:border-slate-800" />
              ))
            ) : (
              currentRepos.map((repo) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group flex flex-col justify-between p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 hover:bg-white dark:hover:bg-slate-900 hover:shadow-lg transition-all duration-200"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 group-hover:text-blue-600 transition-colors">
                        <FaGithub size={18} />
                      </div>
                      <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-xs font-medium">
                        <span className="flex items-center gap-1">
                          <FaStar size={11} className="text-amber-500" /> {repo.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <FaCodeBranch size={11} /> {repo.forks_count}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                      <span className="truncate">{repo.name}</span>
                      <FiExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 shrink-0" />
                    </h3>

                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {repo.description || "Production code repository and engineering logic implementation."}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${getLanguageColor(repo.language)}`} />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{repo.language || "General"}</span>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      Updated {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </motion.a>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center items-center gap-4">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <FaChevronLeft size={10} />
              <span>Previous</span>
            </button>

            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span>Next</span>
              <FaChevronRight size={10} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
