import Contacts from "../Contacts/Contacts";

const About = () => {
  return (
    <>
      <section
        id="about"
        className="scroll-mt-24 border-t border-white/[0.05] py-12"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold text-white">Обо мне</h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Junior Frontend Developer. Разрабатываю веб-приложения на React и
              TypeScript. Работаю с управлением состоянием, создаю собственные
              проекты и уделяю внимание архитектуре и качеству кода. Постоянно
              развиваю технические навыки.
            </p>
          </div>

          <div id="contacts" className="scroll-mt-24">
            <h2 className="text-2xl font-bold text-white">Контакты</h2>

            <p className="mt-4 text-sm text-slate-400">Связаться со мной:</p>

            <div className="mt-5">
              <Contacts />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.05] py-6">
        <div className="flex flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <span>© {new Date().getFullYear()} Portfolio</span>

          <span>Junior Frontend Developer</span>
        </div>
      </footer>
    </>
  );
};

export default About;
