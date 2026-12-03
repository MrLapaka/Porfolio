import { Mail, Send, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";

const email = "";
const telegramUrl = "https://t.me/LapakaX";

const Contacts = () => {
  return (
    <div className="flex flex-col gap-3">
      <a
        href="https://github.com/MrLapaka"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-xl border border-white/[0.05] bg-[#151d2b] px-4 py-3.5 transition-all duration-200 hover:border-blue-500/30 hover:bg-[#192438]"
      >
        <span className="flex items-center gap-3 text-sm font-medium text-slate-300">
          <SiGithub size={20} />
          GitHub
        </span>

        <ExternalLink
          size={16}
          className="text-slate-500 transition-colors group-hover:text-blue-400"
        />
      </a>

      {email && (
        <a
          href={`mailto:${email}`}
          className="group flex items-center justify-between rounded-xl border border-white/[0.05] bg-[#151d2b] px-4 py-3.5 transition-all duration-200 hover:border-blue-500/30 hover:bg-[#192438]"
        >
          <span className="flex items-center gap-3 text-sm font-medium text-slate-300">
            <Mail size={20} />
            Email
          </span>

          <ExternalLink
            size={16}
            className="text-slate-500 transition-colors group-hover:text-blue-400"
          />
        </a>
      )}

      {telegramUrl && (
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-white/[0.05] bg-[#151d2b] px-4 py-3.5 transition-all duration-200 hover:border-blue-500/30 hover:bg-[#192438]"
        >
          <span className="flex items-center gap-3 text-sm font-medium text-slate-300">
            <Send size={20} />
            Telegram
          </span>

          <ExternalLink
            size={16}
            className="text-slate-500 transition-colors group-hover:text-blue-400"
          />
        </a>
      )}
    </div>
  );
};

export default Contacts;
