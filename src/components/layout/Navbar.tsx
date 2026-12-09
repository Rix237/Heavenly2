import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon, Globe, LogIn, User, ChevronDown, Cpu, Building2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "../../lib/utils";
import Logo from "../ui/Logo";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../contexts/AuthContext";
import AuthModal from "../ui/AuthModal";

const NAV_LINKS = [
  { label: "nav.home", href: "/" },
  { label: "nav.realisations", href: "/#realisations" },
  { label: "nav.services", href: "/services", hasSubmenu: true },
  { label: "nav.wifi", href: "/wifi-zone" },
  { label: "nav.contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isServicesMenuOpen, setIsServicesMenuOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { currentUser, logout } = useAuth();

  const searchParams = new URLSearchParams(location.search);
  const activePole = searchParams.get("pole") === "btp" ? "btp" : "it";

  const [theme, setTheme] = useState(() => {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
      return localStorage.getItem('theme') as string;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Handle smooth scrolling for hash links
  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  // Close Services dropdown on route change, outside click, or Escape key
  useEffect(() => {
    setIsServicesMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(event.target as Node)
      ) {
        setIsServicesMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsServicesMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr');
  };

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return location.pathname === "/" && !location.hash;
    }
    if (href.startsWith("/#")) {
      return location.pathname + location.hash === href;
    }
    return location.pathname === href;
  };

  return (
    <nav className="sticky top-0 z-50 bg-dark-bg/85 backdrop-blur-md border-b border-surface-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group whitespace-nowrap shrink-0">
            <div className="w-10 h-10 bg-dark-panel/50 border border-surface-border rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:shadow-[0_0_20px_rgba(0,123,255,0.5)] group-hover:border-electric-blue/50 transition-all">
              <Logo className="w-6 h-6 text-electric-blue" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">
              Heavenly <span className="text-electric-blue">Tech</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);

              if (link.hasSubmenu) {
                const isBtpActive = location.pathname === "/services" && activePole === "btp";
                const isItActive = location.pathname === "/services" && activePole === "it";

                return (
                  <div
                    key={link.href}
                    ref={servicesDropdownRef}
                    className="relative"
                    onMouseEnter={() => setIsServicesMenuOpen(true)}
                    onMouseLeave={() => setIsServicesMenuOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setIsServicesMenuOpen((prev) => !prev)}
                      aria-expanded={isServicesMenuOpen}
                      aria-haspopup="menu"
                      className={cn(
                        "inline-flex items-center gap-1.5 text-sm font-medium transition-colors py-2 whitespace-nowrap shrink-0 relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded",
                        active
                          ? isBtpActive
                            ? "text-btp-amber"
                            : "text-electric-blue"
                          : "text-gray-400 hover:text-electric-cyan"
                      )}
                    >
                      <span>{t(link.label)}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          isServicesMenuOpen ? "rotate-180" : ""
                        )}
                      />
                      {active && (
                        <span
                          className={cn(
                            "absolute bottom-0 left-0 w-full h-[2px] rounded-full",
                            isBtpActive ? "bg-btp-amber" : "bg-electric-blue"
                          )}
                        />
                      )}
                    </button>

                    {isServicesMenuOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-80 z-50">
                        <div
                          role="menu"
                          className="bg-dark-panel border border-surface-border rounded-2xl p-2 shadow-2xl"
                        >
                          <Link
                            role="menuitem"
                            to="/services?pole=it"
                            onClick={() => setIsServicesMenuOpen(false)}
                            className={cn(
                              "flex items-start gap-3 p-3 rounded-xl transition-colors",
                              isItActive
                                ? "bg-electric-blue/10"
                                : "hover:bg-slate-900/5 dark:hover:bg-white/5"
                            )}
                          >
                            <div className="w-9 h-9 rounded-lg bg-electric-blue/10 text-electric-blue flex items-center justify-center shrink-0 mt-0.5">
                              <Cpu className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className={cn("text-sm font-semibold leading-snug", isItActive ? "text-electric-blue" : "text-white")}>
                                {t("nav.services_it")}
                              </div>
                              <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                                {t("nav.services_it_desc")}
                              </p>
                            </div>
                          </Link>

                          <div className="my-1.5 border-t border-surface-border" />

                          <Link
                            role="menuitem"
                            to="/services?pole=btp"
                            onClick={() => setIsServicesMenuOpen(false)}
                            className={cn(
                              "flex items-start gap-3 p-3 rounded-xl transition-colors",
                              isBtpActive
                                ? "bg-btp-amber/10"
                                : "hover:bg-slate-900/5 dark:hover:bg-white/5"
                            )}
                          >
                            <div className="w-9 h-9 rounded-lg bg-btp-amber/10 text-btp-amber flex items-center justify-center shrink-0 mt-0.5">
                              <Building2 className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className={cn("text-sm font-semibold leading-snug", isBtpActive ? "text-btp-amber" : "text-white")}>
                                {t("nav.services_btp")}
                              </div>
                              <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                                {t("nav.services_btp_desc")}
                              </p>
                            </div>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-electric-cyan relative py-2 whitespace-nowrap shrink-0",
                    active ? "text-electric-blue" : "text-gray-400"
                  )}
                >
                  {t(link.label)}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-electric-blue rounded-full" />
                  )}
                </Link>
              );
            })}
            
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-surface-border shrink-0">
              <button onClick={toggleTheme} className="text-gray-400 hover:text-white transition-colors" title="Toggle theme">
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={toggleLanguage} className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-sm font-medium whitespace-nowrap" title="Switch language">
                <Globe className="w-4 h-4" />
                {i18n.language.toUpperCase()}
              </button>
              {currentUser ? (
                <button onClick={logout} className="flex items-center gap-2 text-white bg-slate-900/5 dark:bg-white/10 hover:bg-slate-900/10 dark:hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors text-sm font-medium border border-surface-border whitespace-nowrap">
                  <User className="w-4 h-4" />
                  Déconnexion
                </button>
              ) : (
                <button onClick={() => setIsAuthOpen(true)} className="flex items-center gap-2 text-[#ffffff] bg-electric-blue hover:bg-electric-cyan px-4 py-1.5 rounded-full transition-colors text-sm font-medium shadow-[0_0_15px_rgba(0,123,255,0.4)] whitespace-nowrap">
                  <LogIn className="w-4 h-4" />
                  Connexion
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleTheme} className="text-gray-400 hover:text-white transition-colors">
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={toggleLanguage} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">
              {i18n.language.toUpperCase()}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white focus:outline-none p-1"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-dark-panel border-b border-surface-border absolute w-full transition-colors duration-300 shadow-xl">
          <div className="px-4 pt-2 pb-4 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.href);

              if (link.hasSubmenu) {
                const isBtpActive = location.pathname === "/services" && activePole === "btp";
                const isItActive = location.pathname === "/services" && activePole === "it";

                return (
                  <div key={link.href} className="space-y-1">
                    <div className="px-3 py-2 text-xs font-semibold text-gray-400 tracking-wide">
                      {t(link.label)}
                    </div>
                    <Link
                      to="/services?pole=it"
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 pl-5 pr-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors",
                        isItActive
                          ? "bg-electric-blue/10 text-electric-blue"
                          : "text-gray-400 hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/5"
                      )}
                    >
                      <Cpu className="w-4 h-4 shrink-0 text-electric-blue" />
                      <span>{t("nav.services_it")}</span>
                    </Link>
                    <Link
                      to="/services?pole=btp"
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center gap-3 pl-5 pr-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors",
                        isBtpActive
                          ? "bg-btp-amber/10 text-btp-amber"
                          : "text-gray-400 hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/5"
                      )}
                    >
                      <Building2 className="w-4 h-4 shrink-0 text-btp-amber" />
                      <span>{t("nav.services_btp")}</span>
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-2.5 min-h-[44px] rounded-lg text-base font-medium",
                    active
                      ? "bg-electric-blue/10 text-electric-blue"
                      : "text-gray-400 hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/5"
                  )}
                >
                  {t(link.label)}
                </Link>
              );
            })}
            
            <div className="mt-4 pt-4 border-t border-surface-border">
              {currentUser ? (
                <button onClick={() => { logout(); setIsOpen(false); }} className="w-full flex items-center justify-center gap-2 text-white bg-slate-900/5 dark:bg-white/10 hover:bg-slate-900/10 dark:hover:bg-white/20 px-4 py-3 rounded-xl transition-colors text-base font-medium">
                  <User className="w-5 h-5" />
                  Déconnexion
                </button>
              ) : (
                <button onClick={() => { setIsAuthOpen(true); setIsOpen(false); }} className="w-full flex items-center justify-center gap-2 text-[#ffffff] bg-electric-blue hover:bg-electric-cyan px-4 py-3 rounded-xl transition-colors text-base font-medium">
                  <LogIn className="w-5 h-5" />
                  Connexion / Créer un compte
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </nav>
  );
}
