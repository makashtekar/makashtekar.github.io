import { useState } from "react";
import homeData from "../data/home.json";
import InteractiveTerminal from "./InteractiveTerminal";
import { LuTerminal, LuUser } from "react-icons/lu";

export default function ImageCard() {
  const [mode, setMode] = useState<"profile" | "terminal">("profile");

  return (
    <div className="flex flex-col w-full md:w-[34%] h-[360px] md:h-full rounded-3xl bg-zinc-950 border border-zinc-800 shadow-xl overflow-hidden animate-slide-up">
      {/* macOS Dark Title Bar with PROFILE | TERMINAL Toggle */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/90 border-b border-zinc-800/80 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/90" />
        </div>

        <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-full p-0.5 text-[10px] font-mono">
          <button
            type="button"
            onClick={() => setMode("profile")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors ${
              mode === "profile"
                ? "bg-sky-500 text-zinc-950 font-bold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <LuUser className="w-3 h-3" />
            PROFILE
          </button>
          <button
            type="button"
            onClick={() => setMode("terminal")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-colors ${
              mode === "terminal"
                ? "bg-sky-500 text-zinc-950 font-bold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <LuTerminal className="w-3 h-3" />
            TERMINAL
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="relative flex-1 w-full min-w-0 overflow-hidden">
        {mode === "profile" ? (
          <div className="relative w-full h-full group">
            <img
              src={homeData.image}
              alt={homeData.name[1]}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900/80 backdrop-blur border border-zinc-700/80 text-[11px] font-mono text-sky-400 mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                  12+ yrs · Senior Engineer
                </span>
                <p className="text-white font-bold text-base leading-tight">
                  {homeData.name[1]}
                </p>
                <p className="text-zinc-400 text-xs font-mono">
                  {homeData.location}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <InteractiveTerminal />
        )}
      </div>
    </div>
  );
}
