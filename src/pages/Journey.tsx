import { useState, useRef, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { LuBriefcase, LuGraduationCap, LuGitBranch } from "react-icons/lu";
import journeyData from "../data/journey.json";
import homeData from "../data/home.json";
import torchIcon from "../assets/icons/torch.svg";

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
    item.type === "work" ? `experience_${item.id}.sh` : `degree_${item.id}.json`;

  return (
    <div
      ref={ref}
      className={`relative pl-6 md:pl-16 pb-10 last:pb-2 group transition-all duration-700 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      }`}
    >
      {/* Circuit track style timeline connector line */}
      <div className="absolute left-[7px] md:left-[11px] top-8 bottom-0 w-[2px] bg-gradient-to-b from-zinc-800 via-zinc-700 to-zinc-900 group-last:hidden" />

      {/* Futuristic Radar pulse dot indicator */}
      <div
        className="absolute left-[-6px] md:left-[-2px] top-1.5 w-6 h-6 md:w-8 md:h-8 rounded-full animate-ping opacity-20 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="absolute left-0 md:left-[4px] top-2.5 w-4 h-4 md:w-5 md:h-5 rounded-full border-2 border-zinc-950 shadow-md z-10 transition-all duration-300 group-hover:scale-125 flex items-center justify-center"
        style={{
          backgroundColor: accentColor,
          boxShadow: `0 0 10px ${accentColor}80`,
        }}
        title={item.type}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
      </div>

      {/* High-fidelity Workstation IDE-File Module Card */}
      <div className="flex flex-col overflow-hidden bg-zinc-900/40 hover:bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/80 shadow-md hover:shadow-xl rounded-2xl transition-[border-color,background-color,transform,box-shadow] duration-300 hover:translate-x-1.5">
        {/* IDE Editor Tab Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-2.5 bg-zinc-950/60 border-b border-zinc-800/80 gap-2 sm:gap-0">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 select-none">
              {item.type === "work" ? (
                <LuBriefcase className="w-3.5 h-3.5 text-sky-400" />
              ) : (
                <LuGraduationCap className="w-3.5 h-3.5 text-indigo-400" />
              )}
            </span>
            <span className="font-mono text-xs font-semibold text-zinc-300 select-none">
              {filename}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500 select-none">
              <LuGitBranch className="w-3 h-3 text-zinc-600" />
              main*
            </span>

            <span
              className="text-[10px] font-mono font-bold px-2 py-0.5 rounded text-white tracking-wider select-none shadow-sm whitespace-nowrap"
              style={{ backgroundColor: `${accentColor}cc` }}
            >
              {item.year}
            </span>
          </div>
        </div>

        {/* Code Layout Grid with Gutter & Content */}
        <div className="flex">
          {/* Left Gutter: Code Line Numbers */}
          <div className="hidden sm:flex flex-col items-end px-3 py-5 bg-zinc-950/20 border-r border-zinc-800/40 text-[10px] font-mono text-zinc-600 select-none min-w-[36px] tracking-wider leading-[1.65]">
            <span>01</span>
            <span>02</span>
            <span>03</span>
            <span>04</span>
            {item.skills && item.skills.length > 0 && <span>05</span>}
          </div>

          {/* Right Area: Core Text Content */}
          <div className="flex-1 p-5 sm:p-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-500 mb-1.5 select-none uppercase tracking-wider">
                <span>{item.type === "work" ? "work" : "edu"}</span>
                <span>/</span>
                <span className="text-zinc-400 font-semibold">{item.institution}</span>
              </div>

              <h3 className="text-base md:text-lg font-bold text-white group-hover:text-sky-300 transition-colors duration-200 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs md:text-sm font-normal text-zinc-400 mt-2.5 leading-relaxed">
                {item.description}
              </p>

              {item.skills && item.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-zinc-800/40">
                  {item.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="text-[10px] font-mono font-semibold bg-zinc-950/60 text-zinc-300 px-2 py-0.5 rounded border border-zinc-800/60 hover:bg-zinc-800/40 hover:border-zinc-600 hover:text-white transition-all duration-150"
                    >
                      #{skill.toLowerCase().replace(/\s+/g, "_")}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Journey() {
  const [isHovered, setIsHovered] = useState(false);
  const [hasHover, setHasHover] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const lastMousePos = useRef({ clientX: 0, clientY: 0 });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setHasHover(window.matchMedia("(hover: hover)").matches);
    }
  }, []);

  useEffect(() => {
    if (!hasHover || !isHovered) return;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      rectRef.current = rect;
      const x = lastMousePos.current.clientX - rect.left;
      const y = lastMousePos.current.clientY - rect.top;
      containerRef.current.style.setProperty("--mouse-x", `${x}px`);
      containerRef.current.style.setProperty("--mouse-y", `${y}px`);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasHover, isHovered]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasHover || !containerRef.current) return;
    rectRef.current = containerRef.current.getBoundingClientRect();
    setIsHovered(true);
    lastMousePos.current = { clientX: e.clientX, clientY: e.clientY };
    const x = e.clientX - rectRef.current.left;
    const y = e.clientY - rectRef.current.top;
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-97.7%, -33.2%)`;
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasHover || !containerRef.current) return;
    if (!rectRef.current) {
      rectRef.current = containerRef.current.getBoundingClientRect();
    }

    lastMousePos.current = { clientX: e.clientX, clientY: e.clientY };
    const x = e.clientX - rectRef.current.left;
    const y = e.clientY - rectRef.current.top;

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-97.7%, -33.2%)`;
    }

    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rectRef.current = null;
  };

  const maskStyle: React.CSSProperties = hasHover
    ? {
        maskImage: `radial-gradient(260px circle at calc(var(--mouse-x, -999px) + 212px) calc(var(--mouse-y, -999px) - 212px), black 30%, rgba(0, 0, 0, 0.25) 100%)`,
        WebkitMaskImage: `radial-gradient(260px circle at calc(var(--mouse-x, -999px) + 212px) calc(var(--mouse-y, -999px) - 212px), black 30%, rgba(0, 0, 0, 0.25) 100%)`,
        opacity: isHovered ? 1 : 0.25,
        transition: "opacity 0.4s ease-out",
        willChange: "mask-image, opacity, transform",
      }
    : {
        opacity: 1,
      };

  return (
    <section
      ref={containerRef}
      id="journey"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative flex h-auto w-full rounded-3xl overflow-hidden justify-center items-center mb-5 border border-zinc-800 shadow-xl bg-zinc-950 transition-all duration-355 ${
        hasHover && isHovered ? "cursor-none [&_*]:!cursor-none" : ""
      }`}
    >
      {/* Spotlight Gradient Background Overlay */}
      {hasHover && (
        <div
          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ease-out ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: `radial-gradient(500px circle at calc(var(--mouse-x, -999px) + 212px) calc(var(--mouse-y, -999px) - 212px), rgba(14, 165, 233, 0.32) 0%, rgba(99, 102, 241, 0.14) 50%, transparent 80%)`,
          }}
        />
      )}

      {/* Custom Torch Cursor */}
      {isHovered && hasHover && (
        <div
          ref={cursorRef}
          className="pointer-events-none fixed left-0 top-0 z-[9999] select-none will-change-transform"
          style={{
            transform: `translate3d(${lastMousePos.current.clientX}px, ${lastMousePos.current.clientY}px, 0) translate(-97.7%, -33.2%)`,
          }}
        >
          <img src={torchIcon} className="w-8 h-8" alt="Flashlight" />
        </div>
      )}

      {/* Subtle grid lines */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Content Container (Masked to reveal under the torch spotlight) */}
      <div
        style={maskStyle}
        className="flex h-auto w-full px-4 py-6 md:p-10 flex-col z-10 relative"
      >
        {/* macOS Window Controls */}
        <div className="flex gap-1.5 mb-6 select-none">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
        </div>

        <div className="flex flex-col mb-8">
          <span className="font-mono text-xs text-zinc-500 mb-2 block tracking-wider font-semibold">
            // journey.tsx - education &amp; 12+ year career timeline
          </span>
          <h2 className="text-2xl md:text-5xl font-extrabold mb-4 text-white">
            &lt;MyJourney /&gt;
          </h2>
          <p className="text-base font-normal text-zinc-400">
            A timeline of my key milestones, education, professional experience, and technical growth.
          </p>
        </div>

        <div className="flex flex-col w-full max-w-4xl mx-auto pl-1 md:pl-4">
          {journeyData.map((item) => (
            <JourneyItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
