import { useState } from "react";
import projectsData from "../data/projects.json";
import ProjectCard, { ProjectItem } from "../components/ProjectCard";
import { LuExternalLink, LuGithub, LuX, LuCheck, LuChevronLeft, LuChevronRight } from "react-icons/lu";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const openProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setSlideIdx(0);
  };

  const modalImages = selectedProject?.images?.filter(Boolean) || [];

  return (
    <section
      id="projects"
      className="flex flex-col w-full rounded-3xl border border-slate-200/80 bg-slate-50/70 bg-ide-grid shadow-md overflow-hidden mb-5 p-6 md:p-10 animate-slide-up"
    >
      {/* macOS Title Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-slate-200/80 select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/90" />
          </div>
          <span className="font-mono text-[11px] text-slate-600 bg-white px-2.5 py-0.5 rounded border border-slate-200">
            root / src / projects
          </span>
        </div>
        <span className="font-mono text-[11px] text-sky-600 font-semibold">
          branch: main • active deploys
        </span>
      </div>

      {/* Section Header */}
      <div className="mb-6">
        <p className="font-mono text-xs text-sky-600 mb-1">
          // projects.tsx - selected repositories &amp; works
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
          &lt;MyProjects /&gt;
        </h2>
        <p className="text-sm text-slate-600 font-normal mt-1">
          Curated production systems spanning MCP servers, streaming platforms, FinTech exchanges, AI tools, and native apps.
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white/90 border border-slate-200/80 rounded-xl px-4 py-2.5 flex items-center justify-between font-mono text-xs">
          <span className="text-slate-500">FEATURED_REPOS</span>
          <span className="font-bold text-slate-900">{projectsData.length}</span>
        </div>
        <div className="bg-white/90 border border-slate-200/80 rounded-xl px-4 py-2.5 flex items-center justify-between font-mono text-xs">
          <span className="text-slate-500">STATUS</span>
          <span className="inline-flex items-center gap-1.5 font-bold text-sky-600">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            STABLE
          </span>
        </div>
      </div>

      {/* 2-Column Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={openProject}
          />
        ))}
      </div>

      {/* Project Detail Modal (inspect_project_details.json) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl text-zinc-100 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Title Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-900 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/90" />
                </div>
                <span className="font-mono text-xs text-zinc-400">
                  inspect_project_details.json
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              >
                <LuX className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Banner / Image Carousel */}
            {modalImages.length > 0 ? (
              <div className="relative h-64 sm:h-72 bg-zinc-900 overflow-hidden select-none">
                <img
                  src={modalImages[slideIdx % modalImages.length]}
                  alt={`${selectedProject.title} screenshot ${slideIdx + 1}`}
                  className="w-full h-full object-contain bg-zinc-950"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent pointer-events-none" />

                {modalImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx((prev) => (prev - 1 + modalImages.length) % modalImages.length)
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-900/80 hover:bg-sky-500 text-white hover:text-zinc-950 flex items-center justify-center border border-zinc-700 transition-colors"
                    >
                      <LuChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx((prev) => (prev + 1) % modalImages.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-900/80 hover:bg-sky-500 text-white hover:text-zinc-950 flex items-center justify-center border border-zinc-700 transition-colors"
                    >
                      <LuChevronRight className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-3 right-5 flex items-center gap-1.5 z-10">
                      {modalImages.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`Go to image ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all ${
                            i === slideIdx % modalImages.length
                              ? "w-5 bg-sky-400"
                              : "w-1.5 bg-zinc-500 hover:bg-zinc-300"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                <div className="absolute bottom-3 left-6 z-10">
                  <span className="font-mono text-[11px] text-sky-400">
                    projects / {selectedProject.slug}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>
            ) : (
              <div
                className={`h-36 bg-gradient-to-br ${selectedProject.gradient} p-6 flex flex-col justify-end relative`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                <div className="relative z-10">
                  <span className="font-mono text-[11px] text-sky-400">
                    projects / {selectedProject.slug}
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-0.5">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>
            )}

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-5">
              <p className="text-sm text-zinc-300 font-normal leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Key Highlights */}
              <div>
                <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-wider mb-2">
                  // Architecture Highlights
                </h4>
                <ul className="flex flex-col gap-1.5">
                  {selectedProject.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs text-zinc-300 font-normal"
                    >
                      <LuCheck className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 font-mono text-[11px] text-sky-300"
                  >
                    #{tag.toLowerCase().replace(/\s+/g, "_")}
                  </span>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-800">
                <div className="flex items-center gap-2.5">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-zinc-950 hover:bg-sky-400 text-xs font-mono font-bold transition-colors"
                    >
                      <LuGithub className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                  {selectedProject.website && (
                    <a
                      href={selectedProject.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-zinc-950 text-xs font-mono font-bold transition-colors"
                    >
                      <LuExternalLink className="w-4 h-4" />
                      Live Site
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-mono text-zinc-300 transition-colors"
                >
                  exit()
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
