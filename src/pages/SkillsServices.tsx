import { useState } from "react";
import skillsData from "../data/skills.json";
import { LuFileCode, LuFolder, LuGitBranch, LuCpu } from "react-icons/lu";

function getSkillIconKey(name: string): string {
  const n = name.toLowerCase().trim();
  if (n.includes("next")) return "nextdotjs";
  if (n.includes("react")) return "react";
  if (n.includes("vue")) return "vuedotjs";
  if (n.includes("kotlin")) return "kotlin";
  if (n.includes("flutter")) return "flutter";
  if (n.includes("typescript")) return "typescript";
  if (n.includes("tailwind")) return "tailwindcss";
  if (n.includes("node")) return "nodedotjs";
  if (n.includes("nest")) return "nestjs";
  if (n.includes("laravel")) return "laravel";
  if (n.includes("php")) return "php";
  if (n.includes("python")) return "python";
  if (n.includes("postgres")) return "postgresql";
  if (n.includes("mongo")) return "mongodb";
  if (n.includes("supabase")) return "supabase";
  if (n.includes("sqlite")) return "sqlite";
  if (n.includes("n8n")) return "n8n";
  if (n.includes("langchain")) return "langchain";
  if (n.includes("openai")) return "anthropic";
  if (n.includes("generative ai") || n.includes("mcp")) return "googlegemini";
  if (n.includes("cloudflare")) return "cloudflare";
  if (n.includes("docker")) return "docker";
  if (n.includes("kubernetes")) return "kubernetes";
  if (n.includes("solidity")) return "solidity";
  if (n.includes("ethereum")) return "ethereum";
  if (n.includes("tauri")) return "tauri";
  if (n.includes("aws")) return "amazonwebservices";
  return "github";
}

function getFileExt(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("react") || n.includes("next")) return ".tsx";
  if (n.includes("vue")) return ".vue";
  if (n.includes("typescript")) return ".ts";
  if (n.includes("tailwind")) return ".css";
  if (n.includes("kotlin")) return ".kt";
  if (n.includes("flutter")) return ".dart";
  if (n.includes("python") || n.includes("langchain")) return ".py";
  if (n.includes("php") || n.includes("laravel")) return ".php";
  if (n.includes("postgres") || n.includes("mongo") || n.includes("supabase") || n.includes("sqlite")) return ".db";
  if (n.includes("solidity") || n.includes("ethereum")) return ".sol";
  if (n.includes("tauri")) return ".rs";
  if (n.includes("n8n") || n.includes("mcp")) return ".json";
  return ".cfg";
}

function TechIcon({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const key = getSkillIconKey(name);
  if (failed) {
    return <LuCpu className="w-3.5 h-3.5 text-sky-500 flex-shrink-0" />;
  }
  return (
    <img
      src={`https://cdn.simpleicons.org/${key}`}
      alt={name}
      className="w-3.5 h-3.5 object-contain flex-shrink-0 select-none"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function SkillsServices() {
  return (
    <section
      id="skills"
      className="flex flex-col w-full rounded-3xl border border-slate-200/80 bg-slate-50/70 bg-ide-grid shadow-md overflow-hidden mb-5 p-6 md:p-10 animate-slide-up"
    >
      {/* macOS Title Bar */}
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200/80 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/90" />
        </div>
        <span className="font-mono text-[11px] text-slate-500">
          root / src / skills_services.sh
        </span>
      </div>

      {/* Section Header */}
      <div className="mb-8">
        <p className="font-mono text-xs text-sky-600 mb-1">
          // skills_services.sh - tech stack &amp; services matrix
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
          &lt;SkillsAndServices /&gt;
        </h2>
        <p className="text-sm text-slate-600 font-normal mt-1">
          Production-tested technologies and engineering services across AI, Full-Stack Web, Mobile, and Cloud.
        </p>
      </div>

      {/* 2-Column Layout: PROJECT_TREE / src (left) & ACTIVE_EDITORS (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: PROJECT_TREE / src */}
        <div className="lg:col-span-6 bg-white/90 border border-slate-200/80 rounded-2xl p-5 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-mono text-xs font-bold text-slate-700">
              PROJECT_TREE / src
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
              WORKSPACE
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {skillsData.skills.map((group) => (
              <div key={group.category} className="flex flex-col gap-2">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-700">
                  <LuFolder className="w-4 h-4 text-sky-500" />
                  <span>/{group.category.toLowerCase().replace(/[^a-z0-9]+/g, "_")}</span>
                </div>
                <div className="flex flex-wrap gap-2 pl-5 border-l border-slate-200">
                  {group.items.map((item) => {
                    const ext = getFileExt(item);
                    const cleanName = item.toLowerCase().replace(/[^a-z0-9]+/g, "");
                    return (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200/80 hover:border-sky-300 text-xs font-mono text-slate-700 transition-colors"
                      >
                        <TechIcon name={item} />
                        <span>{cleanName}</span>
                        <span className="text-sky-600 font-semibold">{ext}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: ACTIVE_EDITORS / SERVICES */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-xs font-bold text-slate-700">
              ACTIVE_EDITORS
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-200/70 text-slate-700">
              SERVICES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5">
            {skillsData.services.map((service) => (
              <div
                key={service.title}
                className="bg-white/95 border border-slate-200/80 hover:border-sky-300 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-700 font-semibold">
                    <LuFileCode className="w-3.5 h-3.5 text-sky-500" />
                    {service.filename}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                    <LuGitBranch className="w-2.5 h-2.5 text-sky-500" />
                    main
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-600 font-normal leading-relaxed mb-3">
                  {service.description}
                </p>
                <div className="font-mono text-[11px] flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400">const stack =</span>
                  {service.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200/70"
                    >
                      "{t}"
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
