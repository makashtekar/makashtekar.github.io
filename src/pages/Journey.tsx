import { useState, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { LuBriefcase, LuGraduationCap, LuGitBranch } from "react-icons/lu";
import journeyData from "../data/journey.json";
import homeData from "../data/home.json";

interface JourneyItemProps {
  item: (typeof journeyData)[0];
}

function JourneyItem({ item }: JourneyItemProps) {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  const accentColor = homeData.color || "#0ea5e9";
  const filename =
    item.type === "work" ? `experience_${item.id}.sh` : `education_${item.id}.json`;

  return (
    <div
      ref={ref}
      className={`relative pl-8 md:pl-14 pb-8 last:pb-2 group transition-all duration-700 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      {/* Circuit track timeline connector */}
      <div className="absolute left-[7px] md:left-[11px] top-8 bottom-0 w-[2px] bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 group-last:hidden" />

      {/* Radar pulse dot */}
      <div
        className="absolute left-[-5px] md:left-[-1px] top-1.5 w-6 h-6 md:w-7 md:h-7 rounded-full animate-ping opacity-20 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="absolute left-0 md:left-[4px] top-2.5 w-4 h-4 md:w-5 md:h-5 rounded-full border-2 border-zinc-950 shadow-md z-10 transition-transform duration-300 group-hover:scale-125 flex items-center justify-center"
        style={{
          backgroundColor: accentColor,
          boxShadow: `0 0 12px ${accentColor}90`,
        }}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
      </div>

      {/* Workstation IDE-File Module Card */}
      <div className="flex flex-col overflow-hidden bg-zinc-900/50 hover:bg-zinc-900/80 border border-zinc-800/80 hover:border-sky-500/40 shadow-md rounded-2xl transition-all duration-300 hover:translate-x-1">
        {/* IDE Tab Header */}
        <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-zinc-950/70 border-b border-zinc-800/80 gap-2">
          <div className="flex items-center gap-2 font-mono text-xs">
            {item.type === "work" ? (
              <LuBriefcase className="w-3.5 h-3.5 text-sky-400" />
            ) : (
              <LuGraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            )}
            <span className="text-zinc-200 font-semibold">{filename}</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-800/80 text-zinc-400 text-[10px]">
              <LuGitBranch className="w-2.5 h-2.5" />
              main*
            </span>
          </div>
          <span className="font-mono text-[11px] text-sky-400 font-semibold">
            {item.year}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-4 md:p-5 flex gap-4">
          <div className="hidden sm:flex flex-col font-mono text-[11px] text-zinc-600 select-none leading-6">
            <span>01</span>
            <span>02</span>
            <span>03</span>
            <span>04</span>
          </div>
          <div className="flex-1">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
              {item.type === "work" ? "WORK" : "EDU"} / {item.institution}
            </div>
            <h3 className="text-base md:text-lg font-bold text-white mb-2">
              {item.title}
            </h3>
            <p className="text-xs md:text-sm text-zinc-400 font-normal leading-relaxed mb-3">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {item.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-0.5 rounded-md bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-sky-300"
                >
                  #{skill.toLowerCase().replace(/\s+/g, "_")}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Journey() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="journey"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative flex flex-col w-full rounded-3xl border border-zinc-800 bg-zinc-950 shadow-xl overflow-hidden mb-5 p-6 md:p-10"
    >
      {/* Interactive Flashlight Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovering ? 1 : 0,
          background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(14, 165, 233, 0.12), transparent 65%)`,
        }}
      />

      {/* macOS Dark Title Bar */}
      <div className="relative z-10 flex items-center justify-between pb-4 mb-6 border-b border-zinc-800/80 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          root / src / journey.tsx
        </span>
      </div>

      {/* Section Header */}
      <div className="relative z-10 mb-8">
        <p className="font-mono text-xs text-sky-400 mb-1">
          // journey.tsx - education &amp; 12+ year career timeline
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          &lt;MyJourney /&gt;
        </h2>
        <p className="text-sm text-zinc-400 font-normal mt-1">
          From PHP &amp; Enterprise Web Apps to Crypto Exchanges, Shopify Plus, and AI / MCP Systems Architecture.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative z-10 flex flex-col">
        {journeyData.map((item) => (
          <JourneyItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
