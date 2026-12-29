import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import testimonialsSeed from "../data/testimonials.json";
import { LuMessageSquarePlus, LuQuote } from "react-icons/lu";

interface GitHubIssue {
  id: number;
  title: string;
  body: string;
  created_at: string;
  user: {
    login: string;
  };
}

export default function Testimonials() {
  const [ghTestimonials, setGhTestimonials] = useState<GitHubIssue[]>([]);
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const repoOwner = "makashtekar";
  const repoName = "makashtekar.github.io";
  const issuesApiUrl = `https://api.github.com/repos/${repoOwner}/${repoName}/issues?state=open`;
  const newIssueUrl = `https://github.com/${repoOwner}/${repoName}/issues/new?title=${encodeURIComponent(
    "[Testimonial] Recommendation for Mukesh Ashtekar"
  )}&body=${encodeURIComponent(
    "**Your Name & Role:**\n\n**Project / Collaboration:**\n\n**Recommendation:**\n"
  )}`;

  useEffect(() => {
    fetch(issuesApiUrl)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const filtered = data.filter((issue: any) => {
          if (issue.pull_request) return false;
          const hasLabel =
            issue.labels &&
            issue.labels.some((l: any) => l.name.toLowerCase() === "testimonial");
          const hasTitle =
            issue.title && issue.title.toLowerCase().includes("testimonial");
          return hasLabel || hasTitle;
        });
        setGhTestimonials(filtered);
      })
      .catch(() => setGhTestimonials([]));
  }, [issuesApiUrl]);

  return (
    <section
      id="testimonials"
      ref={ref}
      className={`flex flex-col w-full rounded-3xl border border-slate-200/80 bg-slate-50/70 bg-ide-grid shadow-md overflow-hidden mb-5 p-6 md:p-10 transition-all duration-700 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-100"
      }`}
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
            root / src / testimonials
          </span>
        </div>
        <span className="font-mono text-[11px] text-slate-500">
          branch: main • status: read-write
        </span>
      </div>

      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-xs text-sky-600 mb-1">
            // testimonials.tsx - client recommendations &amp; highlights
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            &lt;Testimonials /&gt;
          </h2>
          <p className="text-sm text-slate-600 font-normal mt-1">
            Client highlights from Upwork, Fiverr, and FinTech collaborations — plus live GitHub-verified reviews.
          </p>
        </div>

        <a
          href={newIssueUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 self-start md:self-auto whitespace-nowrap flex-shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-sky-600 text-white font-mono text-xs font-semibold transition-colors shadow-sm"
        >
          <LuMessageSquarePlus className="w-4 h-4" />
          + write_testimonial.sh
        </a>
      </div>

      {/* Testimonial Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ghTestimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-sky-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4"
          >
            <div>
              <LuQuote className="w-5 h-5 text-sky-500 mb-2" />
              <p className="text-xs text-slate-600 font-normal leading-relaxed whitespace-pre-line">
                {item.body}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between font-mono text-[11px]">
              <span className="font-bold text-slate-900">@{item.user.login}</span>
              <span className="text-sky-600">GitHub Verified</span>
            </div>
          </div>
        ))}

        {testimonialsSeed.map((item) => (
          <div
            key={item.id}
            className="bg-white/95 border border-slate-200/80 hover:border-sky-300 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <LuQuote className="w-5 h-5 text-sky-500" />
                <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 font-mono text-[10px] border border-sky-200/70">
                  {item.tag}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                "{item.quote}"
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-900">{item.author}</p>
              <p className="text-[11px] font-mono text-slate-500">
                {item.role} · {item.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
