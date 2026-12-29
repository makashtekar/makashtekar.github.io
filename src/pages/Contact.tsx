import { useState } from "react";
import ContactLinks from "../components/ContactLinks";
import homeData from "../data/home.json";
import contactData from "../data/contacts.json";
import { LuTerminal, LuFolderHeart, LuCopy, LuCheck, LuPlay } from "react-icons/lu";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = (value: string, field: "email" | "phone") => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill in all fields before executing send_message.sh");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${contactData.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="flex h-auto w-full rounded-3xl animate-slide-up overflow-hidden justify-center items-center relative border border-slate-200/80 shadow-md"
    >
      {/* Pastel Sky / Cyan / Mint Gradient Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 38%, #ecfeff 72%, #d1fae5 100%)",
        }}
      />

      {/* Content Container */}
      <div className="flex h-auto w-full bg-white/30 backdrop-blur-[2px] p-6 md:p-10 flex-col gap-6 z-10">
        {/* macOS Window Title Bar */}
        <div className="flex items-center justify-between w-full pb-3 border-b border-slate-900/10 select-none">
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5 flex-shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/90 shadow-sm" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/90 shadow-sm" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/90 shadow-sm" />
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-600 bg-white/60 px-2.5 py-1 rounded border border-slate-200/60">
              <LuTerminal className="w-3.5 h-3.5 text-sky-600" />
              <span>bash</span>
              <span>-</span>
              <span className="text-slate-900 font-semibold">establish_connection.sh</span>
            </div>
          </div>

          <span className="hidden sm:inline font-mono text-[11px] text-slate-600 font-semibold">
            CONTACT_SESSION
          </span>
        </div>

        {/* Section Header */}
        <div>
          <p className="font-mono text-xs text-sky-700 mb-1">
            // contact.sh - connection channels &amp; endpoints
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            &lt;Connect /&gt;
          </h2>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: contact_profile.yaml + CTA + Socials */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <div className="bg-white/90 border border-slate-200/80 rounded-2xl p-5 shadow-sm font-mono text-xs">
              <div className="text-slate-400 mb-3">// contact_profile.yaml</div>
              <div className="flex gap-4">
                <div className="flex flex-col text-slate-400/70 select-none leading-6">
                  {["01", "02", "03", "04", "05", "06", "07", "08"].map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </div>
                <div className="flex flex-col leading-6 text-slate-700 font-normal overflow-x-auto">
                  <div>
                    <span className="text-sky-700 font-semibold">developer:</span>{" "}
                    <span className="text-emerald-700">"{homeData.name[1]}"</span>
                  </div>
                  <div>
                    <span className="text-sky-700 font-semibold">status:</span>{" "}
                    <span className="text-emerald-700">"open_to_collaborations"</span>
                  </div>
                  <div>
                    <span className="text-sky-700 font-semibold">location:</span>{" "}
                    <span className="text-emerald-700">"{homeData.location}"</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sky-700 font-semibold">email:</span>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="text-sky-600 underline hover:text-sky-800"
                    >
                      "{contactData.email}"
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(contactData.email, "email")}
                      title="Copy email"
                      className="text-slate-400 hover:text-sky-600"
                    >
                      {copiedField === "email" ? (
                        <LuCheck className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <LuCopy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sky-700 font-semibold">phone:</span>
                    <span className="text-emerald-700">"{contactData.phone}"</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(contactData.phone, "phone")}
                      title="Copy phone"
                      className="text-slate-400 hover:text-sky-600"
                    >
                      {copiedField === "phone" ? (
                        <LuCheck className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <LuCopy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <div>
                    <span className="text-sky-700 font-semibold">availability:</span>{" "}
                    <span className="text-emerald-700">"{homeData.availability}"</span>
                  </div>
                  <div>
                    <span className="text-sky-700 font-semibold">timezone:</span>{" "}
                    <span className="text-emerald-700">"{homeData.timezone}"</span>
                  </div>
                  <div>
                    <span className="text-sky-700 font-semibold">website:</span>{" "}
                    <a
                      href={contactData.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sky-600 underline hover:text-sky-800"
                    >
                      "{contactData.website}"
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contactData.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-mono text-xs font-bold shadow-md transition-all hover:-translate-y-0.5"
              >
                <LuPlay className="w-3.5 h-3.5 fill-current" />
                run_contact.sh
              </a>
              <ContactLinks />
            </div>
          </div>

          {/* Right Column: $ ./send_message.sh */}
          <form
            onSubmit={handleSendMessage}
            className="lg:col-span-6 bg-white/95 border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col gap-4"
          >
            <div className="font-mono text-xs font-bold text-slate-700 border-b border-slate-100 pb-2">
              $ ./send_message.sh
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-name" className="font-mono text-[11px] text-slate-500">
                name:
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="enter your name"
                className="w-full border-b border-slate-200 focus:border-sky-500 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent font-normal"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-email" className="font-mono text-[11px] text-slate-500">
                email:
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enter your email"
                className="w-full border-b border-slate-200 focus:border-sky-500 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent font-normal"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-message" className="font-mono text-[11px] text-slate-500">
                message:
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="write your inquiry or message..."
                className="w-full border border-slate-200 focus:border-sky-500 rounded-xl p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none bg-slate-50/50 font-normal resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-slate-900 hover:bg-sky-600 text-white font-mono text-xs font-bold transition-colors shadow-sm"
            >
              sh send_message.sh
            </button>
          </form>
        </div>

        {/* Status Footer Line */}
        <div className="flex items-center gap-2 pt-2 font-mono text-[11px] text-slate-600">
          <LuFolderHeart className="w-4 h-4 text-sky-600" />
          <span>Session compiled successfully. Ready for inquiries.</span>
        </div>
      </div>
    </section>
  );
}
