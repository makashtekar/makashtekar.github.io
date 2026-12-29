import Navbar from "./Navbar";
import homeData from "../data/home.json";

export default function Header() {
  return (
    <header className="flex justify-between w-full h-14 items-center text-sm animate-slide-down relative z-50">
      <div className="items-center flex gap-2.5 pl-1">
        <span
          className="inline-flex animate-pulse rounded-full w-4 h-4 shadow-sm"
          title="Available for AI, SaaS & Full-Stack Architecture"
          style={{
            backgroundColor: homeData.color,
            boxShadow: `0 0 10px ${homeData.color}80`,
          }}
        />
        <a
          href="#home"
          className="font-extrabold tracking-wider text-slate-900 hover:text-sky-600 transition-colors"
        >
          {homeData.name[0]}
        </a>
      </div>
      <Navbar />
    </header>
  );
}
