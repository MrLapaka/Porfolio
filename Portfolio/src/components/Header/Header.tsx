import { useState } from "react";
import { CodeXml, Menu, X } from "lucide-react";

const navigation = [
  { title: "Проекты", href: "#projects" },
  { title: "Навыки", href: "#skills" },
  { title: "Обо мне", href: "#about" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="relative z-50 w-full border-b border-white/[0.04]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2 text-xl font-bold text-white"
        >
          <CodeXml size={30} className="text-blue-500" />
          <span>Портфолио</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-blue-400"
            >
              {item.title}
            </a>
          ))}

          <a
            href="#contacts"
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Контакты
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:bg-white/5 md:hidden"
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/[0.05] bg-[#0b1018] px-4 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-blue-400"
              >
                {item.title}
              </a>
            ))}

            <a
              href="#contacts"
              onClick={closeMenu}
              className="mt-1 rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Контакты
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
