import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronRight,
  MessageCircle,
  X,
} from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";
import SafeImage from "../ui/SafeImage";
import {
  BTP_HERO_IMAGE,
  BTP_PROCESS_STEPS,
  BTP_PROJECTS,
  BTP_SUBSERVICES,
  buildWhatsAppUrl,
  type BtpProjectCategory,
  type BtpProjectConfig,
} from "../../data/btpData";

type ProjectFilter = "all" | BtpProjectCategory;

const FILTER_OPTIONS: ProjectFilter[] = [
  "all",
  "architecture",
  "building",
  "civil",
  "renovation",
];

export default function BtpSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const [selectedProject, setSelectedProject] = useState<BtpProjectConfig | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return BTP_PROJECTS;
    return BTP_PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const scrollToDomains = () => {
    const el = document.getElementById("btp-domains");
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }
  };

  const selectedProjectTitle = selectedProject
    ? t(`services.btp.projects.${selectedProject.id}.title`)
    : "";

  const selectedProjectHighlights = selectedProject
    ? (t(`services.btp.projects.${selectedProject.id}.highlights`, {
        returnObjects: true,
      }) as string[])
    : [];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. Architectural Hero Banner */}
      <section aria-labelledby="btp-hero-heading">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-surface-border min-h-[400px] sm:min-h-[480px] md:min-h-[520px] flex items-end shadow-[0_20px_50px_rgba(0,0,0,0.14)]">
          <SafeImage
            src={BTP_HERO_IMAGE}
            alt={t("services.btp.kicker")}
            fallbackTitle={t("services.btp.kicker")}
            accent="amber"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-neutral-950/94 via-neutral-950/65 to-neutral-950/25"
          />

          <div className="relative z-10 w-full p-5 sm:p-10 md:p-14 max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-btp-gold mb-2.5 sm:mb-3">
              {t("services.btp.kicker")}
            </p>
            <h2
              id="btp-hero-heading"
              className="text-2xl sm:text-4xl md:text-5xl font-display font-bold text-[#ffffff] leading-[1.1] tracking-tight mb-3.5 sm:mb-5 [text-wrap:balance]"
            >
              {t("services.btp.hero_title_1")}{" "}
              <span className="text-btp-gold">{t("services.btp.hero_title_highlight")}</span>
            </h2>
            <p className="text-neutral-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mb-6 sm:mb-8">
              {t("services.btp.hero_desc")}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={buildWhatsAppUrl(t("services.btp.hero_whatsapp_msg"))}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[46px] bg-btp-amber hover:bg-btp-gold text-[#ffffff] text-sm sm:text-base font-semibold px-5 sm:px-6 py-3 sm:py-3.5 rounded-full transition-colors text-center sm:whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t("services.btp.hero_cta_quote")}
              </a>

              <button
                type="button"
                onClick={scrollToDomains}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] bg-neutral-950/60 hover:bg-neutral-950/85 text-[#ffffff] border border-[#ffffff]/25 text-sm sm:text-base font-medium px-5 sm:px-6 py-3 sm:py-3.5 rounded-full transition-colors text-center sm:whitespace-nowrap backdrop-blur-sm cursor-pointer"
              >
                {t("services.btp.hero_cta_explore")}
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Five Integrated BTP Specialties */}
      <section id="btp-domains" aria-labelledby="btp-domains-heading" className="scroll-mt-24">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-btp-amber mb-2.5 sm:mb-3">
            {t("services.btp.domains_kicker")}
          </p>
          <h3
            id="btp-domains-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-3 sm:mb-4 [text-wrap:balance]"
          >
            {t("services.btp.domains_heading")}
          </h3>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
            {t("services.btp.domains_desc")}
          </p>
        </div>

        <div className="flex flex-col gap-7 sm:gap-10">
          {BTP_SUBSERVICES.map((item, index) => {
            const Icon = item.icon;
            const title = t(`services.btp.subservices.${item.id}.title`);
            const summary = t(`services.btp.subservices.${item.id}.summary`);
            const deliverables = t(`services.btp.subservices.${item.id}.deliverables`, {
              returnObjects: true,
            }) as string[];
            const whatsappMsg = t(`services.btp.subservices.${item.id}.whatsapp_msg`);

            return (
              <ScrollReveal key={item.id}>
                <article
                  className={`bg-dark-panel border border-surface-border hover:border-btp-amber/40 rounded-2xl sm:rounded-3xl overflow-hidden transition-colors group flex flex-col ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:w-[44%] relative overflow-hidden shrink-0 bg-dark-bg">
                    <SafeImage
                      src={item.image}
                      alt={title}
                      fallbackTitle={title}
                      accent="amber"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  </div>

                  <div className="p-5 sm:p-8 lg:p-12 flex-grow flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4 sm:mb-5">
                      <span className="font-display font-bold text-lg sm:text-xl text-btp-amber tabular-nums tracking-wider">
                        {item.number}.
                      </span>
                      <span className="h-px w-8 bg-surface-border" aria-hidden="true" />
                      <Icon className="w-5 h-5 text-btp-amber shrink-0" aria-hidden="true" />
                    </div>

                    <h4 className="text-xl sm:text-2xl md:text-3xl font-display font-bold text-white leading-snug mb-2.5 sm:mb-3">
                      {title}
                    </h4>

                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-5 sm:mb-6">
                      {summary}
                    </p>

                    <div className="border-t border-surface-border pt-4 sm:pt-5 mb-6 sm:mb-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 mb-3">
                        {t("services.btp.deliverables_label")}
                      </p>
                      <ul className="space-y-2 sm:space-y-2.5">
                        {Array.isArray(deliverables) &&
                          deliverables.map((point, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm md:text-[15px] text-gray-300 leading-relaxed"
                            >
                              <Check
                                className="w-4 h-4 text-btp-amber shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="mt-auto">
                      <a
                        href={buildWhatsAppUrl(whatsappMsg)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] bg-btp-amber/12 hover:bg-btp-amber text-btp-amber hover:text-[#ffffff] text-sm sm:text-base font-semibold px-5 sm:px-6 py-3 rounded-full transition-colors text-center sm:whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        {t("services.btp.domain_cta")}
                        <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 3. Five-Stage Execution Methodology */}
      <section
        aria-labelledby="btp-process-heading"
        className="border-t border-surface-border pt-14 sm:pt-20"
      >
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-btp-amber mb-2.5 sm:mb-3">
            {t("services.btp.process_kicker")}
          </p>
          <h3
            id="btp-process-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-3 sm:mb-4 [text-wrap:balance]"
          >
            {t("services.btp.process_heading")}
          </h3>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
            {t("services.btp.process_desc")}
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-surface-border">
          {BTP_PROCESS_STEPS.map((step, idx) => (
            <li
              key={step.id}
              className={`py-6 sm:py-7 lg:py-8 ${
                idx < BTP_PROCESS_STEPS.length - 1
                  ? "border-b lg:border-b-0 lg:border-r border-surface-border"
                  : ""
              } ${idx > 0 ? "lg:pl-6" : ""} lg:pr-6 flex flex-col`}
            >
              <span className="font-display font-bold text-2xl sm:text-3xl text-btp-amber tabular-nums leading-none mb-3 sm:mb-4">
                {step.number}.
              </span>
              <h4 className="font-display font-bold text-lg sm:text-xl text-white mb-2 sm:mb-2.5 leading-snug">
                {t(`services.btp.process_steps.${step.id}.title`)}
              </h4>
              <p className="text-sm text-gray-400 leading-relaxed mb-4 sm:mb-5 flex-grow">
                {t(`services.btp.process_steps.${step.id}.desc`)}
              </p>
              <p className="text-xs text-gray-500 pt-3.5 sm:pt-4 border-t border-surface-border">
                <span className="font-semibold uppercase tracking-wider text-btp-amber">
                  {t("services.btp.process_deliverable_label")} :{" "}
                </span>
                <span className="text-gray-300">
                  {t(`services.btp.process_steps.${step.id}.deliverable`)}
                </span>
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Filterable Model Projects Gallery */}
      <section
        aria-labelledby="btp-gallery-heading"
        className="border-t border-surface-border pt-14 sm:pt-20"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-btp-amber mb-2.5 sm:mb-3">
              {t("services.btp.gallery_kicker")}
            </p>
            <h3
              id="btp-gallery-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-3 sm:mb-4 [text-wrap:balance]"
            >
              {t("services.btp.gallery_heading")}
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              {t("services.btp.gallery_desc")}
            </p>
          </div>

          <div
            role="group"
            aria-label={t("services.btp.gallery_heading")}
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                    isSelected
                      ? "bg-btp-amber text-[#ffffff] border-btp-amber"
                      : "bg-dark-panel text-gray-300 border-surface-border hover:border-btp-amber/50 hover:text-white"
                  }`}
                >
                  {t(`services.btp.filters.${filter}`)}
                </button>
              );
            })}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <p className="text-gray-400 py-12 text-center border border-surface-border rounded-2xl">
            {t("services.btp.gallery_empty")}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredProjects.map((project) => {
              const title = t(`services.btp.projects.${project.id}.title`);
              const categoryLabel = t(`services.btp.projects.${project.id}.category_label`);
              const location = t(`services.btp.projects.${project.id}.location`);
              const surface = t(`services.btp.projects.${project.id}.surface`);
              const duration = t(`services.btp.projects.${project.id}.duration`);
              const excerpt = t(`services.btp.projects.${project.id}.excerpt`);

              return (
                <article
                  key={project.id}
                  className="bg-dark-panel border border-surface-border hover:border-btp-amber/45 rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col transition-colors group"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="aspect-[16/10] w-full relative overflow-hidden bg-dark-bg block text-left cursor-pointer"
                    aria-label={`${title} — ${t("services.btp.gallery_view_details")}`}
                  >
                    <SafeImage
                      src={project.image}
                      alt={title}
                      fallbackTitle={title}
                      accent="amber"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                    />
                  </button>

                  <div className="p-5 sm:p-7 flex flex-col flex-grow">
                    <p className="text-xs font-medium text-gray-500 mb-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold uppercase tracking-wider text-btp-amber">
                        {categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t("services.btp.gallery_model_tag")}</span>
                    </p>

                    <h4 className="text-xl md:text-2xl font-display font-bold text-white mb-2 sm:mb-2.5 leading-snug">
                      {title}
                    </h4>

                    <p className="text-sm md:text-[15px] text-gray-400 leading-relaxed mb-5 sm:mb-6 flex-grow">
                      {excerpt}
                    </p>

                    <div className="pt-4 sm:pt-5 border-t border-surface-border flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                      <div className="text-xs text-gray-400 tabular-nums flex items-center gap-2.5 sm:gap-3">
                        <span className="font-medium text-white">{surface}</span>
                        <span aria-hidden="true" className="text-gray-500">
                          ·
                        </span>
                        <span>{duration}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 min-h-[36px] text-sm font-semibold text-btp-amber hover:text-btp-gold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {t("services.btp.gallery_view_details")}
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. Bottom BTP Conversion Banner */}
      <section aria-labelledby="btp-cta-heading">
        <div className="bg-dark-panel border border-surface-border rounded-2xl sm:rounded-3xl p-6 sm:p-12 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-btp-amber mb-2.5 sm:mb-3">
              {t("services.btp.cta_banner.kicker")}
            </p>
            <h3
              id="btp-cta-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white leading-tight mb-3 sm:mb-4 [text-wrap:balance]"
            >
              {t("services.btp.cta_banner.heading")}
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              {t("services.btp.cta_banner.desc")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 sm:gap-3.5 shrink-0">
            <a
              href={buildWhatsAppUrl(t("services.btp.hero_whatsapp_msg"))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[46px] bg-btp-amber hover:bg-btp-gold text-[#ffffff] text-sm sm:text-base font-semibold px-5 sm:px-6 py-3 sm:py-3.5 rounded-full transition-colors text-center sm:whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              {t("services.btp.cta_banner.btn_whatsapp")}
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] border border-surface-border hover:border-btp-amber/50 text-white text-sm sm:text-base font-medium px-5 sm:px-6 py-3 sm:py-3.5 rounded-full transition-colors text-center sm:whitespace-nowrap"
            >
              {t("services.btp.cta_banner.btn_contact")}
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-50 bg-neutral-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="btp-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={(event) => event.stopPropagation()}
              className="bg-dark-panel border border-surface-border rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl my-auto"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-dark-bg">
                <SafeImage
                  src={selectedProject.image}
                  alt={selectedProjectTitle}
                  fallbackTitle={selectedProjectTitle}
                  accent="amber"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t("services.btp.modal.close")}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 rounded-full bg-neutral-950/75 hover:bg-neutral-950 text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-btp-amber mb-2">
                  {t(`services.btp.projects.${selectedProject.id}.category_label`)} ·{" "}
                  {t("services.btp.gallery_model_tag")}
                </p>

                <h3
                  id="btp-modal-title"
                  className="text-xl sm:text-3xl font-display font-bold text-white leading-tight mb-5 sm:mb-6"
                >
                  {selectedProjectTitle}
                </h3>

                {/* Technical Specs Grid */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 py-4 sm:py-5 border-y border-surface-border mb-5 sm:mb-6">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                      {t("services.btp.modal.location_label")}
                    </dt>
                    <dd className="text-sm font-medium text-white">
                      {t(`services.btp.projects.${selectedProject.id}.location`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                      {t("services.btp.modal.surface_label")}
                    </dt>
                    <dd className="text-sm font-medium text-white tabular-nums">
                      {t(`services.btp.projects.${selectedProject.id}.surface`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                      {t("services.btp.modal.duration_label")}
                    </dt>
                    <dd className="text-sm font-medium text-white tabular-nums">
                      {t(`services.btp.projects.${selectedProject.id}.duration`)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                      {t("services.btp.modal.mission_label")}
                    </dt>
                    <dd className="text-sm font-medium text-white">
                      {t(`services.btp.projects.${selectedProject.id}.mission`)}
                    </dd>
                  </div>
                </dl>

                <div className="mb-5 sm:mb-6">
                  <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    {t("services.btp.modal.overview_title")}
                  </h4>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {t(`services.btp.projects.${selectedProject.id}.description`)}
                  </p>
                </div>

                <div className="mb-5 sm:mb-6">
                  <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
                    {t("services.btp.modal.highlights_title")}
                  </h4>
                  <ul className="space-y-2 sm:space-y-2.5">
                    {Array.isArray(selectedProjectHighlights) &&
                      selectedProjectHighlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-btp-amber shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <p className="text-xs text-gray-500 mb-6 sm:mb-7">{t("services.btp.modal.notice")}</p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4 pt-5 border-t border-surface-border">
                  <a
                    href={buildWhatsAppUrl(
                      `${t("services.btp.hero_whatsapp_msg")} (${selectedProjectTitle})`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[46px] bg-btp-amber hover:bg-btp-gold text-[#ffffff] text-sm sm:text-base font-semibold px-5 sm:px-6 py-3 rounded-full transition-colors text-center"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t("services.btp.modal.cta_similar")}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="min-h-[42px] text-sm font-medium text-gray-400 hover:text-white px-4 py-2 transition-colors cursor-pointer text-center"
                  >
                    {t("services.btp.modal.close")}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
