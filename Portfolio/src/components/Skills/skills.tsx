import { skills } from "../../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24 py-14">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Технологии и инструменты
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Технологии, которые использую в разработке.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div
              key={skill.name}
              className="group flex items-center gap-4 rounded-xl border border-white/[0.05] bg-[#151d2b] px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-[#192438]"
            >
              <Icon
                size={32}
                color={skill.color}
                className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />

              <span className="text-sm font-semibold text-slate-200">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
