import { LuExternalLink, LuGithub, LuCode } from "react-icons/lu";

export interface ProjectItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  description: string;
  image?: string;
  images?: string[];
  github: string;
  website: string;
  tags: string[];
  gradient: string;
  highlights: string[];
}

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <div
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group relative flex flex-col justify-between h-[280px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer text-left"
    >
      {/* Stylized gradient or real project screenshot background */}
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-105`} />
      )}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-slate-950/30" />

      {/* Top Pills */}
      <div className="relative z-10 flex items-center justify-between p-4">
        <div className="flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-sky-500/20 text-sky-200 border border-sky-400/30 backdrop-blur-sm">
            {project.category}
          </span>
          {project.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/10 text-slate-200 border border-white/15 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
        <LuCode className="w-4 h-4 text-white/60 group-hover:text-sky-300 transition-colors flex-shrink-0" />
      </div>

      {/* Bottom Title, Description & Action Links */}
      <div className="relative z-10 p-5 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors truncate">
            {project.title}
          </h3>
          <p className="text-xs text-slate-300/90 font-normal line-clamp-2 mt-1 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div
          className="flex items-center gap-2 flex-shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              title={`${project.title} GitHub`}
              className="w-9 h-9 rounded-full bg-white text-slate-900 hover:bg-sky-400 hover:text-slate-950 flex items-center justify-center shadow-md transition-colors"
            >
              <LuGithub className="w-4 h-4" />
            </a>
          )}
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              title={`${project.title} Live Site`}
              className="w-9 h-9 rounded-full bg-white text-slate-900 hover:bg-sky-400 hover:text-slate-950 flex items-center justify-center shadow-md transition-colors"
            >
              <LuExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
