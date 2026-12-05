import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Truck,
  Package,
  ShoppingBag,
  Warehouse,
  Building2,
  MapPin,
  ShieldCheck,
  Clock3,
  CreditCard,
  Headphones,
  ArrowUpRight,
  ArrowRight,
  X,
  Sparkles,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

// ============================================
// SERVICE ICON SELECTOR
// Automatically selects an icon using the
// service title and description.
// ============================================

const getServiceIcon = (service) => {
  const text =
    `${service.title || ""} ${service.description || ""}`.toLowerCase();

  if (
    text.includes("corporate") ||
    text.includes("business") ||
    text.includes("sme")
  ) {
    return Building2;
  }

  if (
    text.includes("cash") ||
    text.includes("payment") ||
    text.includes("money")
  ) {
    return CreditCard;
  }

  if (text.includes("warehouse") || text.includes("hub")) {
    return Warehouse;
  }

  if (text.includes("track") || text.includes("location")) {
    return MapPin;
  }

  if (
    text.includes("shopping") ||
    text.includes("shop") ||
    text.includes("e-commerce")
  ) {
    return ShoppingBag;
  }

  if (
    text.includes("package") ||
    text.includes("parcel") ||
    text.includes("booking")
  ) {
    return Package;
  }

  if (text.includes("support") || text.includes("help")) {
    return Headphones;
  }

  if (text.includes("secure") || text.includes("safe")) {
    return ShieldCheck;
  }

  if (
    text.includes("fast") ||
    text.includes("time") ||
    text.includes("delivery")
  ) {
    return Truck;
  }

  return Package;
};

// ============================================
// CARD ACCENT COLORS
// Static Tailwind classes prevent dynamic
// class-generation problems.
// ============================================

const cardThemes = [
  {
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
    hoverIcon: "group-hover:bg-blue-500",
    glow: "group-hover:shadow-blue-500/10",
    accent: "from-blue-500 to-cyan-400",
    label: "FAST & RELIABLE",
  },
  {
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    hoverIcon: "group-hover:bg-emerald-500",
    glow: "group-hover:shadow-emerald-500/10",
    accent: "from-emerald-500 to-teal-400",
    label: "EASY PAYMENTS",
  },
  {
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-400",
    hoverIcon: "group-hover:bg-violet-500",
    glow: "group-hover:shadow-violet-500/10",
    accent: "from-violet-500 to-purple-400",
    label: "SMART MANAGEMENT",
  },
  {
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
    hoverIcon: "group-hover:bg-amber-500",
    glow: "group-hover:shadow-amber-500/10",
    accent: "from-amber-500 to-orange-400",
    label: "BUSINESS SOLUTIONS",
  },
];

// ============================================
// ANIMATION VARIANTS
// ============================================

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

// ============================================
// MAIN COMPONENT
// ============================================

const Services = ({ servicesPromise }) => {
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const shouldReduceMotion = useReducedMotion();

  // ============================================
  // FETCH SERVICES
  // ============================================

  useEffect(() => {
    let isMounted = true;

    if (!servicesPromise) {
      setError(new Error("No services promise provided"));
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    Promise.resolve(servicesPromise)
      .then((data) => {
        if (!isMounted) return;

        // Supports both an array and { data: [...] }
        const services = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
            ? data.data
            : [];

        setAllServices(services);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;

        console.error("Error loading services:", err);
        setError(err);
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [servicesPromise]);

  // ============================================
  // MODAL CONTROLS
  // ============================================

  const openModal = (service) => {
    setSelectedService(service);
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  // Close modal with Escape key and prevent
  // background scrolling while modal is open.
  useEffect(() => {
    if (!selectedService) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

  // ============================================
  // LOADING STATE
  // ============================================

  if (loading) {
    return (
      <section className="bg-slate-950 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-4 h-4 w-32 animate-pulse rounded-full bg-slate-800" />
            <div className="mx-auto h-9 w-64 animate-pulse rounded-lg bg-slate-800" />
            <div className="mx-auto mt-4 h-4 max-w-md animate-pulse rounded bg-slate-800" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-800 bg-slate-900 p-7"
              >
                <div className="mb-6 h-14 w-14 rounded-2xl bg-slate-800" />
                <div className="mb-4 h-5 w-3/4 rounded bg-slate-800" />
                <div className="h-4 w-full rounded bg-slate-800" />
                <div className="mt-3 h-4 w-2/3 rounded bg-slate-800" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ============================================
  // ERROR STATE
  // ============================================

  if (error) {
    return (
      <section className="bg-slate-950 px-4 py-20">
        <div className="mx-auto max-w-2xl rounded-3xl border border-red-500/20 bg-slate-900 p-10 text-center shadow-xl">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
            <AlertCircle size={32} />
          </div>

          <h2 className="text-2xl font-bold text-white">
            Unable to Load Services
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Something went wrong while loading our services. Please try
            refreshing the page.
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <RefreshCw size={17} />
            Refresh Page
          </button>
        </div>
      </section>
    );
  }

  // ============================================
  // EMPTY STATE
  // ============================================

  if (!allServices || allServices.length === 0) {
    return (
      <section className="bg-slate-950 px-4 py-20">
        <div className="mx-auto max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
            <Package size={32} />
          </div>

          <h2 className="text-2xl font-bold text-white">
            No Services Available
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            We don't have any services to display right now. Please check back
            later.
          </p>
        </div>
      </section>
    );
  }

  // ============================================
  // MAIN UI
  // ============================================

  return (
    <section className="relative isolate overflow-hidden bg-[#071426] px-4 py-20 sm:py-24">
      {/* ========================================
          BACKGROUND DECORATIONS
      ======================================== */}

      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:55px_55px]" />

      <div className="mx-auto max-w-7xl">
        {/* ========================================
            SECTION HEADER
        ======================================== */}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-14 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-5 py-2 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/15">
            <Sparkles size={15} className="text-cyan-400" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              What We Offer
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Services Built Around{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
              Your Needs
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            From everyday deliveries to business logistics, discover flexible
            solutions designed to make every delivery simpler, smarter, and more
            convenient.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 hover:w-32" />
        </motion.div>

        {/* ========================================
            SERVICE COUNTER
        ======================================== */}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <p className="text-sm font-semibold text-white">
              Explore Our Services
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Find the right solution for your needs
            </p>
          </div>

          <span className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-blue-300">
            {allServices.length} Services
          </span>
        </motion.div>

        {/* ========================================
            SERVICE CARDS
        ======================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {allServices.map((service, index) => {
            const Icon = getServiceIcon(service);
            const theme = cardThemes[index % cardThemes.length];

            const description =
              service.description || "Discover more about this service.";

            return (
              <motion.article
                key={service._id || service.id || index}
                variants={shouldReduceMotion ? {} : cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                transition={{ duration: 0.3 }}
                className={`group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-7 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-slate-600 hover:bg-slate-900 hover:shadow-2xl ${theme.glow}`}
              >
                {/* Card top gradient */}
                <div
                  className={`absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r ${theme.accent} transition-transform duration-500 group-hover:scale-x-100`}
                />

                {/* Background glow */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/0 blur-[70px] transition-all duration-500 group-hover:bg-blue-500/10" />

                {/* Card header */}
                <div className="relative mb-7 flex items-center justify-between">
                  {/* Service icon */}
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${theme.iconBg} ${theme.iconColor} ${theme.hoverIcon} transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:text-white group-hover:shadow-lg`}
                  >
                    <Icon size={30} strokeWidth={1.7} />
                  </div>

                  {/* Service number */}
                  <span className="text-4xl font-black tracking-tighter text-slate-800 transition-all duration-300 group-hover:text-slate-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Category label */}
                <div className="relative mb-3">
                  <span
                    className={`inline-flex rounded-full bg-slate-800 px-3 py-1 text-[10px] font-bold tracking-[0.15em] ${theme.iconColor}`}
                  >
                    {theme.label}
                  </span>
                </div>

                {/* Service title */}
                <h3 className="relative mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-blue-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="relative flex-1 text-sm leading-7 text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                  {description.length > 115
                    ? `${description.substring(0, 115).trim()}...`
                    : description}
                </p>

                {/* Read more */}
                <button
                  type="button"
                  onClick={() => openModal(service)}
                  className="relative mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-400 transition-all duration-300 hover:gap-3 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900"
                >
                  Explore Service
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                {/* Bottom accent */}
                <div
                  className={`absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r ${theme.accent} transition-transform duration-500 group-hover:scale-x-100`}
                />
              </motion.article>
            );
          })}
        </motion.div>

        {/* ========================================
            BOTTOM CTA
        ======================================== */}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-r from-blue-600/15 via-slate-900 to-cyan-500/10 p-7 sm:p-10"
        >
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <div className="mb-2 flex items-center justify-center gap-2 text-cyan-300 sm:justify-start">
                <CheckCircle2 size={17} />

                <span className="text-xs font-bold uppercase tracking-widest">
                  Let's Get Started
                </span>
              </div>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Ready for a smarter delivery experience?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Explore our services and find the right solution for you.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                document.getElementById("services")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-500/30"
            >
              Explore Services
              <ArrowRight size={17} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* ========================================
          SERVICE DETAILS MODAL
      ======================================== */}

      {selectedService && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 30, scale: 0.95 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative my-auto w-full max-w-lg overflow-hidden rounded-3xl border border-slate-700 bg-[#0D1B2E] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal top accent */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-teal-400" />

            {/* Close button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close service details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-all duration-300 hover:rotate-90 hover:bg-red-500/10 hover:text-red-400"
            >
              <X size={20} />
            </button>

            {/* Modal icon */}
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
              {React.createElement(getServiceIcon(selectedService), {
                size: 32,
                strokeWidth: 1.7,
              })}
            </div>

            {/* Modal heading */}
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
              Service Details
            </span>

            <h3
              id="service-modal-title"
              className="mt-3 pr-8 text-2xl font-extrabold text-white sm:text-3xl"
            >
              {selectedService.title}
            </h3>

            {/* Full description */}
            <p className="mt-5 text-sm leading-8 text-slate-400">
              {selectedService.description ||
                "Contact our team to learn more about this service."}
            </p>

            {/* Service information */}
            <div className="mt-7 rounded-2xl border border-slate-700 bg-slate-800/60 p-5 transition-all duration-300 hover:border-blue-500/40 hover:bg-slate-800">
              <div className="mb-3 flex items-center gap-2 text-blue-300">
                <Clock3 size={17} />

                <h4 className="text-sm font-bold text-white">
                  Why Choose This Service?
                </h4>
              </div>

              <p className="text-xs leading-7 text-slate-400">
                Discover a convenient solution designed to simplify your
                delivery experience. Our goal is to provide a smoother, more
                organized, and reliable service experience.
              </p>
            </div>

            {/* Modal footer */}
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-slate-500 hover:bg-slate-800 hover:text-white"
              >
                Close
              </button>

              <button
                type="button"
                onClick={closeModal}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
              >
                Got It
                <ArrowUpRight size={17} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Services;
