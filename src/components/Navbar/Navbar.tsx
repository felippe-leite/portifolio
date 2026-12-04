import { useLanguage } from "../../i18n/useLanguage";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { certificates } from "../../data/certificates";
import { education } from "../../data/education";

function Navbar() {
  const { t, language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );

  const [activeSection, setActiveSection] = useState("");

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const nextTheme = theme === "dark" ? "light" : "dark";

    const updateTheme = () => {
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
      try {
        localStorage.setItem("portfolio-theme", nextTheme);
      } catch {
        // The theme still works when browser storage is unavailable.
      }
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (updateCallback: () => void) => {
          finished: Promise<void>;
        };
      }
    ).startViewTransition;

    if (reduceMotion || !startViewTransition) {
      updateTheme();
      return;
    }

    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    document.documentElement.style.setProperty("--theme-x", `${x}px`);
    document.documentElement.style.setProperty("--theme-y", `${y}px`);
    document.documentElement.style.setProperty("--theme-radius", `${radius}px`);

    startViewTransition.call(document, updateTheme);
  }

  function handleNavigation(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    setIsOpen(false);

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
  }

  const links = [
    { label: "Sobre", href: "#about" },
    { label: "Experiência", href: "#experience" },
    { label: "Projetos", href: "#projects" },
    ...(education.length > 0
      ? [{ label: "Educação", href: "#education" }]
      : []),
    ...(certificates.length > 0
      ? [{ label: "Certificados", href: "#certificates" }]
      : []),
    { label: "Tecnologias", href: "#technologies" },
    { label: "Explorando", href: "#exploring" },
    { label: "Contato", href: "#contact" },
  ];

  // Destaca no menu a seção que está no meio da tela
  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          // Ao sair do meio da tela sem outra seção entrar (voltando ao topo), nada fica destacado
          setActiveSection((current) => (entry.isIntersecting ? href : current === href ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- os links só mudam com os dados estáticos
  }, []);

  const linkClass = (href: string) =>
    activeSection === href ? "text-accent" : "transition-colors hover:text-accent";

  return (
    <nav className="border-b border-line/10 pb-6">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#"
          className="font-display text-sm font-semibold tracking-tight"
          onClick={(event) => handleNavigation(event, "#")}
        >
          Felippe Leite
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-3 text-sm text-muted xl:flex xl:gap-5">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => handleNavigation(event, link.href)}
                aria-current={activeSection === link.href ? "location" : undefined}
                className={`relative ${linkClass(link.href)} after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
                  activeSection === link.href ? "after:scale-x-100" : "after:scale-x-0"
                }`}
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro")}
            title={t(theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro")}
            className="rounded-md border border-line/15 p-2 text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
          >
            {theme === "dark" ? (
              <FiSun className="theme-toggle-icon" aria-hidden="true" size={18} />
            ) : (
              <FiMoon className="theme-toggle-icon" aria-hidden="true" size={18} />
            )}
          </button>
          <div
            role="group"
            aria-label={t("Idioma")}
            className="flex rounded-md border border-line/15 p-1 font-mono text-xs"
          >
            {(["pt", "en"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setLanguage(option)}
                aria-pressed={language === option}
                aria-label={option === "pt" ? "Português" : "English"}
                lang={option === "pt" ? "pt-BR" : "en"}
                className={`rounded px-2 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-accent ${
                  language === option
                    ? "bg-action text-on-action"
                    : "text-muted hover:text-accent"
                }`}
              >
                {option === "pt" ? "PT" : "ENG"}
              </button>
            ))}
          </div>

          {/* Mobile button */}
          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            className="text-muted transition-colors hover:text-accent xl:hidden"
            aria-label={t(isOpen ? "Fechar menu" : "Abrir menu")}
            aria-expanded={isOpen}
          >
            <span className="text-xl">{isOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <ul className="mt-6 flex flex-col gap-4 border-t border-line/10 pt-6 text-sm text-muted xl:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => handleNavigation(event, link.href)}
                aria-current={activeSection === link.href ? "location" : undefined}
                className={`block ${linkClass(link.href)}`}
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
