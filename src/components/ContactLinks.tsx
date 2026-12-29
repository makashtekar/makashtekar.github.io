import contactData from "../data/contacts.json";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { LuGlobe, LuFileText } from "react-icons/lu";

export default function ContactLinks() {
  const links = [
    {
      label: "GitHub",
      href: contactData.github,
      icon: <FaGithub className="w-4 h-4" />,
    },
    {
      label: "LinkedIn",
      href: contactData.linkedin,
      icon: <FaLinkedin className="w-4 h-4" />,
    },
    {
      label: "SkyRoute API",
      href: contactData.website,
      icon: <LuGlobe className="w-4 h-4" />,
    },
    {
      label: "WhatsApp",
      href: contactData.whatsapp,
      icon: <FaWhatsapp className="w-4 h-4" />,
    },
    {
      label: "Resume / CV",
      href: contactData.cv,
      icon: <LuFileText className="w-4 h-4" />,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {links.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          title={item.label}
          aria-label={item.label}
          className="w-10 h-10 rounded-xl bg-white/90 hover:bg-sky-500 text-slate-700 hover:text-white border border-slate-200/80 shadow-sm flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
