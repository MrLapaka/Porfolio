import { ArrowDown, CodeXml } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className="grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:py-20"
    >
      <div className="max-w-xl">
        <span className="inline-flex rounded-full border border-blue-500 px-4 py-1.5 text-sm font-medium text-blue-400">
          Junior Frontend Developer
        </span>

        <h1 className="mt-5 text-4xl leading-[1.15] font-bold tracking-tight text-white sm:text-5xl">
          Разрабатываю современные{" "}
          <span className="text-blue-500">веб-приложения</span>
        </h1>

        <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg">
          Создаю удобные и функциональные интерфейсы на React, Next.js и
          TypeScript.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500"
          >
            Мои проекты
            <ArrowDown size={18} />
          </a>

          <a
            href="https://github.com/MrLapaka"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white transition-all duration-200 hover:border-blue-500 hover:bg-blue-500/10"
          >
            <SiGithub size={19} />
            GitHub
          </a>
        </div>
      </div>

      <div className="relative flex min-h-[280px] items-center justify-center sm:min-h-[350px]">
        <div className="absolute h-64 w-64 rounded-full bg-blue-600/20 blur-[100px]" />
        <div
          aria-hidden="true"
          className="relative z-10 w-full max-w-[460px] -rotate-2"
        >
          <div className="flex aspect-[1.5/1] overflow-hidden rounded-t-2xl border-2 border-slate-500/80 bg-[#111c2e] p-4 shadow-2xl shadow-blue-950/40">
            <div className="flex w-[23%] flex-col gap-5 border-r border-slate-700/70 pr-3 pt-3">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="h-1 w-3/4 rounded-full bg-slate-600"
                />
              ))}
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-6">
              <CodeXml size={85} strokeWidth={1.8} className="text-blue-500" />
              <div className="flex w-3/4 flex-col gap-3">
                <div className="h-1.5 w-1/2 rounded-full bg-orange-400/70" />

                <div className="h-1.5 w-full rounded-full bg-slate-600" />

                <div className="h-1.5 w-4/5 rounded-full bg-slate-600" />

                <div className="h-1.5 w-3/5 rounded-full bg-slate-600" />
              </div>
            </div>
          </div>
          <div className="mx-auto h-4 w-[108%] -translate-x-[4%] rounded-b-[50%] bg-gradient-to-b from-slate-400 via-slate-500 to-slate-800 shadow-xl" />
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
