import { useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Building2,
  ChevronRight,
  Code2,
  Cpu,
  GraduationCap,
  Network,
  Server,
  ShieldCheck,
  SignalHigh,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import ScrollReveal from "../components/ui/ScrollReveal";
import SafeImage from "../components/ui/SafeImage";
import BtpSection from "../components/services/BtpSection";
import { buildWhatsAppUrl, IT_WHATSAPP_NUMBER } from "../data/btpData";

type ServicePole = "it" | "btp";

export default function Services() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReducedMotion = useReducedMotion();

  const poleParam = searchParams.get("pole");
  const isBtpRoute = location.pathname.replace(/\/+$/, "") === "/btp";
  const activePole: ServicePole = isBtpRoute || poleParam === "btp" ? "btp" : "it";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }, [activePole, prefersReducedMotion]);

  const handleSelectPole = (pole: ServicePole) => {
    if (pole === activePole) return;
    if (isBtpRoute) {
      navigate(`/services?pole=${pole}`);
      return;
    }
    setSearchParams({ pole });
  };

  const itServices = [
    {
      id: "network",
      title: t("services.items.network.title"),
      description: t("services.items.network.desc"),
      icon: Network,
      color: "from-blue-500/20 to-blue-600/5",
      iconColor: "text-blue-500",
      image:
        "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: "server",
      title: t("services.items.server.title"),
      description: t("services.items.server.desc"),
      icon: Server,
      color: "from-indigo-500/20 to-indigo-600/5",
      iconColor: "text-indigo-500",
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: "security",
      title: t("services.items.security.title"),
      description: t("services.items.security.desc"),
      icon: ShieldCheck,
      color: "from-electric-blue/20 to-electric-blue/5",
      iconColor: "text-electric-blue",
      image:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1600",
    },
    {
      id: "software",
      title: t("services.items.software.title"),
      description: t("services.items.software.desc"),
      icon: Code2,
      color: "from-purple-500/20 to-purple-600/5",
      iconColor: "text-purple-500",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "cloud",
      title: t("services.items.cloud.title"),
      description: t("services.items.cloud.desc"),
      icon: Cpu,
      color: "from-cyan-500/20 to-cyan-600/5",
      iconColor: "text-cyan-500",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "isp",
      title: t("services.items.isp.title"),
      description: t("services.items.isp.desc"),
      icon: SignalHigh,
      color: "from-emerald-500/20 to-emerald-600/5",
      iconColor: "text-emerald-500",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "training",
      title: t("services.items.training.title"),
      description: t("services.items.training.desc"),
      icon: GraduationCap,
      color: "from-amber-500/20 to-amber-600/5",
      iconColor: "text-amber-500",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1600",
    },
  ];

  return (
    <div className="pt-12 sm:pt-20 md:pt-28 pb-16 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Unified Header */}
      <div className="text-center mb-8 sm:mb-12">
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4 sm:mb-5 [text-wrap:balance]"
        >
          {t("services.title1")}{" "}
          <span
            className={`transition-colors duration-300 ${
              activePole === "btp" ? "text-btp-amber" : "text-electric-blue"
            }`}
          >
            {t("services.title2")}
          </span>
        </motion.h1>
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="max-w-2xl mx-auto text-gray-400 text-base sm:text-lg leading-relaxed"
        >
          {t("services.desc")}
        </motion.p>
      </div>

      {/* Pole Segmented Switcher */}
      <div className="flex justify-center mb-10 sm:mb-16">
        <div
          role="tablist"
          aria-label={`${t("services.title1")} ${t("services.title2")}`}
          className="grid grid-cols-1 sm:inline-flex w-full sm:w-auto max-w-md sm:max-w-none items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl sm:rounded-full bg-dark-panel border border-surface-border shadow-sm"
        >
          <button
            id="tab-pole-it"
            type="button"
            role="tab"
            aria-selected={activePole === "it"}
            aria-controls="panel-pole-it"
            onClick={() => handleSelectPole("it")}
            className={`inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[46px] px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-full text-sm sm:text-base font-semibold transition-colors sm:whitespace-nowrap cursor-pointer ${
              activePole === "it"
                ? "bg-electric-blue text-[#ffffff]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
            {t("services.poles.it")}
          </button>

          <button
            id="tab-pole-btp"
            type="button"
            role="tab"
            aria-selected={activePole === "btp"}
            aria-controls="panel-pole-btp"
            onClick={() => handleSelectPole("btp")}
            className={`inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[46px] px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-full text-sm sm:text-base font-semibold transition-colors sm:whitespace-nowrap cursor-pointer ${
              activePole === "btp"
                ? "bg-btp-amber text-[#ffffff]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            {t("services.poles.btp")}
          </button>
        </div>
      </div>

      {/* Pole Content */}
      <AnimatePresence mode="wait">
        {activePole === "it" ? (
          <motion.div
            key="it-pole"
            id="panel-pole-it"
            role="tabpanel"
            aria-labelledby="tab-pole-it"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          >
            <div className="max-w-3xl mb-10 sm:mb-14">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-electric-blue mb-2.5 sm:mb-3">
                {t("services.it_kicker")}
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-3 sm:mb-4 [text-wrap:balance]">
                {t("services.it_heading")}
              </h2>
              <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
                {t("services.it_desc")}
              </p>
            </div>

            <div className="flex flex-col gap-8 sm:gap-12">
              {itServices.map((service, index) => {
                const Icon = service.icon;
                const whatsappUrl = buildWhatsAppUrl(
                  `J'suis intéressé par ${service.title}, pourrais-je en savoir plus ?`,
                  IT_WHATSAPP_NUMBER
                );

                return (
                  <ScrollReveal key={service.id}>
                    <div
                      className={`bg-dark-panel border border-surface-border rounded-2xl sm:rounded-3xl overflow-hidden hover:border-electric-blue/35 transition-all group flex flex-col ${
                        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                      } shadow-[0_4px_30px_rgba(0,0,0,0.08)]`}
                    >
                      <div className="h-52 sm:h-64 md:h-auto md:w-5/12 lg:w-2/5 relative overflow-hidden shrink-0 bg-dark-bg">
                        <SafeImage
                          src={service.image}
                          alt={service.title}
                          fallbackTitle={service.title}
                          accent="blue"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 bg-gradient-to-t ${
                            index % 2 === 0 ? "md:bg-gradient-to-r" : "md:bg-gradient-to-l"
                          } from-dark-panel/70 via-transparent to-transparent pointer-events-none`}
                        />
                      </div>

                      <div className="p-5 sm:p-8 md:p-12 lg:p-14 flex-grow flex flex-col relative z-10 justify-center">
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-35 transition-opacity duration-500 pointer-events-none`}
                        />

                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center mb-5 sm:mb-7 bg-dark-bg border border-surface-border group-hover:scale-105 transition-transform duration-300 ${service.iconColor} relative z-20`}
                        >
                          <Icon className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
                        </div>

                        <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white mb-3 sm:mb-4 relative z-20 group-hover:text-electric-blue transition-colors duration-300">
                          {service.title}
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-sm sm:text-base md:text-lg relative z-20 mb-6 sm:mb-7">
                          {service.description}
                        </p>
                        <div className="relative z-20 mt-auto items-start flex">
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] bg-electric-blue/10 hover:bg-electric-blue text-electric-blue hover:text-[#ffffff] px-5 sm:px-6 py-3 rounded-full text-sm sm:text-base font-semibold transition-colors"
                          >
                            {t("services.learn_more")}
                            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="btp-pole"
            id="panel-pole-btp"
            role="tabpanel"
            aria-labelledby="tab-pole-btp"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          >
            <BtpSection />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
