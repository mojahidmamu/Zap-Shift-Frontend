import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Package,
  Wallet,
  Warehouse,
  Building2,
  CheckCircle2,
  X,
  Sparkles,
} from "lucide-react";

const howItWorksData = [
  {
    number: "01",
    title: "Booking Pick & Drop",
    description:
      "Schedule convenient parcel pickups and deliveries without leaving your home or office.",
    details:
      "Our Pick & Drop service makes sending parcels simple. Place a booking, provide pickup and delivery details, and let our delivery team handle the rest.",
    benefits: [
      "Convenient pickup scheduling",
      "Door-to-door delivery",
      "Easy booking process",
      "Reliable parcel handling",
    ],
    icon: Package,
    color: "text-blue-600",
    bg: "bg-blue-50",
    hoverBg: "group-hover:bg-blue-600",
  },
  {
    number: "02",
    title: "Cash On Delivery",
    description:
      "Make online shopping easier with a convenient payment option when your parcel arrives.",
    details:
      "Cash on Delivery gives customers the flexibility to pay when they receive their orders. It helps create a convenient shopping experience and builds customer confidence.",
    benefits: [
      "Pay when the order arrives",
      "Convenient payment experience",
      "Suitable for online shoppers",
      "Simple order payment process",
    ],
    icon: Wallet,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    hoverBg: "group-hover:bg-emerald-600",
  },
  {
    number: "03",
    title: "Delivery Hub",
    description:
      "Manage parcels through organized delivery hubs for smoother and more efficient distribution.",
    details:
      "Our Delivery Hub service helps organize parcel handling and distribution. It supports a structured delivery process from collection to the final destination.",
    benefits: [
      "Organized parcel management",
      "Efficient distribution process",
      "Better delivery coordination",
      "Centralized parcel handling",
    ],
    icon: Warehouse,
    color: "text-amber-600",
    bg: "bg-amber-50",
    hoverBg: "group-hover:bg-amber-500",
  },
  {
    number: "04",
    title: "SME & Corporate",
    description:
      "Flexible delivery support for small businesses, growing brands, and corporate organizations.",
    details:
      "We aim to support businesses with convenient delivery solutions. Whether you manage a small online store or a growing company, our service can help simplify your delivery operations.",
    benefits: [
      "Business-focused delivery support",
      "Solutions for growing businesses",
      "Convenient parcel management",
      "Flexible delivery arrangements",
    ],
    icon: Building2,
    color: "text-violet-600",
    bg: "bg-violet-50",
    hoverBg: "group-hover:bg-violet-600",
  },
];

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

const HowItWork = () => {
  const [selectedService, setSelectedService] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const closeModal = () => setSelectedService(null);

  // Close modal with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-white px-4 py-20 sm:py-24">
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-blue-300/20 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-indigo-300/20 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* ================= SECTION HEADER ================= */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-14 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-5 py-2 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
            <Sparkles size={16} className="text-blue-600" />
            <span className="text-sm font-semibold tracking-wide text-blue-700">
              Simple & Convenient
            </span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            How It{" "}
            <span className="relative inline-block text-blue-600">
              Works
              <span className="absolute -bottom-2 left-0 h-1 w-full origin-left scale-x-75 rounded-full bg-blue-600/20 transition-transform duration-500 hover:scale-x-100" />
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
            Discover our services designed to make parcel delivery and business
            operations easier, faster, and more convenient.
          </p>
        </motion.div>

        {/* ================= SERVICE CARDS ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {howItWorksData.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                variants={shouldReduceMotion ? {} : cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -9 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_5px_25px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-[0_20px_45px_rgba(37,99,235,0.12)]"
              >
                {/* Hover background glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-blue-100/0 blur-3xl transition-all duration-500 group-hover:bg-blue-200/70" />

                {/* Card number */}
                <span className="absolute right-5 top-4 select-none text-5xl font-black tracking-tighter text-slate-100 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-100/80">
                  {item.number}
                </span>

                {/* Icon */}
                <div
                  className={`relative mb-7 flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} ${item.color} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${item.hoverBg} group-hover:text-white group-hover:shadow-lg`}
                >
                  <Icon
                    size={27}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Card content */}
                <div className="relative flex flex-1 flex-col">
                  <h3 className="mb-3 text-lg font-bold text-slate-800 transition-colors duration-300 group-hover:text-blue-700">
                    {item.title}
                  </h3>

                  <p className="flex-1 text-sm leading-7 text-slate-500 transition-colors duration-300 group-hover:text-slate-600">
                    {item.description}
                  </p>

                  {/* Learn more */}
                  <button
                    type="button"
                    onClick={() => setSelectedService(item)}
                    className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg py-1 text-sm font-bold text-blue-600 transition-all duration-300 hover:gap-3 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4"
                  >
                    Learn More
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>
                </div>

                {/* Bottom hover line */}
                <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-blue-500 to-indigo-500 transition-transform duration-500 group-hover:scale-x-100" />
              </motion.article>
            );
          })}
        </motion.div>

        {/* ================= BOTTOM MESSAGE ================= */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-slate-500">
            Have questions about our services?{" "}
            <span className="font-semibold text-blue-600 transition-colors duration-300 hover:text-blue-800">
              We are here to help.
            </span>
          </p>
        </motion.div>
      </div>

      {/* ================= SERVICE DETAILS MODAL ================= */}
      {selectedService && (
        <div
          className="modal modal-open bg-slate-950/50 p-4 backdrop-blur-sm"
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
              shouldReduceMotion ? false : { opacity: 0, y: 25, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="modal-box relative max-h-[90vh] max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="btn btn-circle btn-ghost btn-sm absolute right-4 top-4 text-slate-500 transition-all duration-300 hover:rotate-90 hover:bg-red-50 hover:text-red-600"
            >
              <X size={20} />
            </button>

            {/* Modal icon */}
            <div
              className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl ${selectedService.bg} ${selectedService.color} transition-transform duration-300 hover:scale-110`}
            >
              {React.createElement(selectedService.icon, {
                size: 32,
                strokeWidth: 1.8,
              })}
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Our Services / {selectedService.number}
            </p>

            <h3
              id="service-modal-title"
              className="mb-4 text-2xl font-extrabold text-slate-900"
            >
              {selectedService.title}
            </h3>

            <p className="mb-7 text-sm leading-7 text-slate-600">
              {selectedService.details}
            </p>

            {/* Benefits */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50/50">
              <h4 className="mb-5 font-bold text-slate-800">What You Get</h4>

              <ul className="space-y-4">
                {selectedService.benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, x: -10 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.07 }}
                    className="group flex items-center gap-3 rounded-lg p-2 transition-all duration-300 hover:translate-x-1 hover:bg-white hover:shadow-sm"
                  >
                    <CheckCircle2
                      size={19}
                      className="shrink-0 text-emerald-500 transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="text-sm font-medium text-slate-600 transition-colors duration-300 group-hover:text-slate-900">
                      {benefit}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Modal actions */}
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeModal}
                className="btn btn-ghost rounded-xl text-slate-600 transition-all duration-300 hover:bg-slate-100"
              >
                Close
              </button>

              <button
                type="button"
                onClick={closeModal}
                className="btn rounded-xl border-0 bg-blue-600 px-6 text-white shadow-md shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30"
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

export default HowItWork;
