import React, { useState, useRef, useEffect } from "react";
import projectsData from "../data/projects.json";
import contactData from "../data/contacts.json";
import homeData from "../data/home.json";

interface HistoryItem {
  text: string;
  isInput: boolean;
  prompt?: boolean;
}

export default function InteractiveTerminal() {
  const [history, setHistory] = useState<HistoryItem[]>([
    { text: "Mukesh Portfolio OS v2.4.0 (tty/1)", isInput: false },
    { text: "Type 'help' to view commands or 'ls' to inspect files.", isInput: false },
    { text: "", isInput: false },
  ]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const files: Record<string, string> = {
    "about.txt": `${homeData.name[1]}\n-----------------------------------\n${homeData.description}\n\nLocation: ${homeData.location}\nExperience: 12+ Years`,
    "skills.json": JSON.stringify(
      {
        ai_automation: ["MCP Servers", "Generative AI", "n8n", "LangChain", "Python"],
        frontend_mobile: ["React", "Next.js", "TypeScript", "Kotlin", "React Native", "Tailwind"],
        backend_db: ["Node.js", "NestJS", "PHP / Laravel", "PostgreSQL", "Supabase"],
        cloud_web3: ["AWS", "Cloudflare Workers", "Docker", "Solidity", "Tauri / Rust"],
      },
      null,
      2
    ),
    "projects.list": projectsData
      .map((p) => `* ${p.title} [${p.category}]\n  Tags: ${p.tags.join(", ")}\n  Repo: ${p.github}`)
      .join("\n\n"),
    "contact.cfg": `email="${contactData.email}"\nphone="${contactData.phone}"\ngithub="${contactData.github}"\nlinkedin="${contactData.linkedin}"\nwebsite="${contactData.website}"\ncv="${contactData.cv}"`,
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const newIndex = historyIndex + 1;
      if (newIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    }
  };

  const renderPrompt = () => (
    <>
      <span className="text-sky-400 font-bold select-none">visitor@makashtekar</span>
      <span className="text-zinc-500 font-bold select-none">:</span>
      <span className="text-cyan-300 font-bold select-none">~</span>
      <span className="text-zinc-400 font-bold select-none">$ </span>
    </>
  );

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    setCommandHistory((prev) => [...prev, trimmedInput]);
    setHistoryIndex(-1);

    const newHistory = [...history, { text: input, isInput: true, prompt: true }];
    const args = trimmedInput.split(/\s+/);
    const command = args[0].toLowerCase();

    let output = "";
    switch (command) {
      case "help":
        output = [
          "Available commands:",
          "  help          Show this help message",
          "  ls            List virtual portfolio files",
          "  cat <file>    Read file (e.g. cat about.txt)",
          "  neofetch      Display system & stack info",
          "  whoami        Print current user",
          "  clear         Clear terminal output",
        ].join("\n");
        break;
      case "ls":
        output = Object.keys(files).join("   ");
        break;
      case "cat":
        if (!args[1]) {
          output = "Usage: cat <filename>\nFiles: " + Object.keys(files).join(", ");
        } else if (files[args[1]]) {
          output = files[args[1]];
        } else {
          output = `cat: ${args[1]}: No such file or directory`;
        }
        break;
      case "whoami":
        output = "visitor (exploring Mukesh Ashtekar's portfolio)";
        break;
      case "neofetch":
        output = [
          "  __  __    _    ",
          " |  \\/  |  / \\   OS: Mukesh Portfolio OS v2.4",
          " | |\\/| | / _ \\  Host: makashtekar.github.io",
          " | |  | |/ ___ \\ Kernel: React / Vite / Tailwind",
          " |_|  |_/_/   \\_\\ Stack: AI · MCP · Full-Stack · Web3",
          "                 Exp: 12+ Years | Surat, India",
        ].join("\n");
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      default:
        output = `bash: ${command}: command not found. Type 'help' for commands.`;
    }

    setHistory([...newHistory, { text: output, isInput: false }, { text: "", isInput: false }]);
    setInput("");
  };

  return (
    <div
      ref={containerRef}
      onClick={handleTerminalClick}
      className="w-full h-full bg-zinc-950 text-zinc-200 font-mono text-xs p-4 overflow-y-auto cursor-text select-text leading-relaxed"
    >
      {history.map((item, idx) => (
        <div key={idx} className="whitespace-pre-wrap break-words">
          {item.prompt ? (
            <>
              {renderPrompt()}
              <span className="text-zinc-100">{item.text}</span>
            </>
          ) : (
            <span className="text-zinc-300">{item.text}</span>
          )}
        </div>
      ))}

      <form onSubmit={handleCommandSubmit} className="flex items-center mt-1">
        {renderPrompt()}
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Interactive terminal input"
          placeholder="type 'help'..."
          className="flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-600 focus:outline-none ml-1 font-mono text-xs"
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
}
