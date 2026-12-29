import { useState } from "react";
import ImageCard from "../components/ImageCard";
import homeData from "../data/home.json";
import journeyData from "../data/journey.json";
import projectsData from "../data/projects.json";
import { LuFileJson, LuFileCode2, LuFileType } from "react-icons/lu";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"index.tsx" | "journey.json" | "projects.ts">("index.tsx");

  const journeyPreview = JSON.stringify(
    journeyData.slice(-4).map((j) => ({
      year: j.year,
      title: j.title,
      org: j.institution,
      type: j.type,
    })),
    null,
    2
  );

  const projectsPreview = `import { Project } from "./types";

export const featuredProjects: Project[] = [
${projectsData
  .slice(0, 4)
  .map(
    (p) => `  {
    id: ${p.id},
    title: "${p.title}",
    tech: [${p.tags.slice(0, 3).map((t) => `"${t}"`).join(", ")}]
  }`
  )
  .join(",\n")}
];`;

  const lineCount =
    activeTab === "index.tsx"
      ? 14
      : Math.max(
          14,
          (activeTab === "journey.json" ? journeyPreview : projectsPreview).split("\n").length
        );

  return (
    <section
      id="home"
      className="flex h-auto md:h-[520px] flex-col-reverse md:flex-row w-full gap-y-5 md:gap-y-0 md:gap-x-5 justify-center md:justify-between pb-2 mb-5"
    >
      {/* Left Card: Light macOS IDE Editor Window */}
      <div className="relative flex flex-col w-full md:w-[65%] h-auto md:h-full rounded-3xl border border-slate-200/80 bg-slate-50/70 bg-ide-grid shadow-md overflow-hidden animate-slide-up">
        {/* Soft corner pastel sky/cyan glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-cyan-200/35 blur-3xl" />

        {/* IDE Title Bar & File Tabs */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-white/75 backdrop-blur-sm border-b border-slate-200/80 select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/90" />
          </div>

          <div className="flex items-center flex-wrap gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/70 font-mono text-[10px] sm:text-[11px]">
            <button
              type="button"
              onClick={() => setActiveTab("index.tsx")}
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-lg transition-all ${
                activeTab === "index.tsx"
                  ? "bg-white text-slate-900 shadow-sm font-semibold"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <LuFileCode2 className="w-3.5 h-3.5 text-sky-500" />
              index.tsx
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("journey.json")}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all ${
                activeTab === "journey.json"
                  ? "bg-white text-slate-900 shadow-sm font-semibold"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <LuFileJson className="w-3.5 h-3.5 text-amber-500" />
              journey.json
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("projects.ts")}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-all ${
                activeTab === "projects.ts"
                  ? "bg-white text-slate-900 shadow-sm font-semibold"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <LuFileType className="w-3.5 h-3.5 text-blue-600" />
              projects.ts
            </button>
          </div>
        </div>

        {/* Editor Body with Line Numbers */}
        <div className="relative z-10 flex flex-1 overflow-y-auto p-5 md:p-7 gap-4">
          {/* Line Gutter */}
          <div className="hidden sm:flex flex-col text-right font-mono text-[11px] text-slate-400/70 select-none leading-7 pt-0.5">
            {Array.from({ length: lineCount }).map((_, idx) => (
              <span key={idx}>{String(idx + 1).padStart(2, "0")}</span>
            ))}
          </div>

          {/* Active Tab Content */}
          {activeTab === "index.tsx" && (
            <div className="flex flex-col justify-center gap-4 flex-1">
              <div className="font-mono text-xs md:text-sm text-slate-600">
                <span className="text-rose-600 font-semibold">import</span>{" "}
                <span className="text-slate-800">{"{ Architect }"}</span>{" "}
                <span className="text-rose-600 font-semibold">from</span>{" "}
                <span className="text-sky-600">"@makashtekar/core"</span>;
              </div>

              <div className="font-mono text-xs text-slate-400">
                // index.tsx - main entrance greeting
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-[32px] font-extrabold text-slate-900 leading-tight tracking-tight">
                {homeData.title}
              </h1>

              <div className="border-l-4 border-sky-500 bg-white/70 backdrop-blur-sm rounded-r-xl px-4 py-3 font-mono text-xs sm:text-sm text-slate-600 font-normal leading-relaxed shadow-sm">
                <span className="text-slate-400 block mb-1">/**</span>
                <span> * {homeData.description}</span>
                <span className="text-slate-400 block mt-1"> */</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-sky-600 text-white text-xs font-mono font-semibold transition-colors shadow-sm"
                >
                  explore_projects()
                </a>
                <a
                  href="#contact"
                  className="px-4 py-2 rounded-xl bg-white hover:bg-sky-50 text-slate-800 border border-slate-200 hover:border-sky-300 text-xs font-mono font-semibold transition-colors"
                >
                  establish_connection.sh
                </a>
              </div>
            </div>
          )}

          {activeTab === "journey.json" && (
            <pre className="font-mono text-xs text-slate-700 leading-6 overflow-x-auto flex-1 font-normal">
              <code>{journeyPreview}</code>
            </pre>
          )}

          {activeTab === "projects.ts" && (
            <pre className="font-mono text-xs text-slate-700 leading-6 overflow-x-auto flex-1 font-normal">
              <code>{projectsPreview}</code>
            </pre>
          )}
        </div>
      </div>

      {/* Right Card: Dark Profile / Interactive Terminal Toggle */}
      <ImageCard />
    </section>
  );
}
