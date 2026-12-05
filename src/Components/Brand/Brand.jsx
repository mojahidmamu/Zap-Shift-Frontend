
import React from "react";

import img1 from "../../assets/assets/brands/amazon_vector.png";
import img2 from "../../assets/assets/brands/amazon.png";
import img3 from "../../assets/assets/brands/casio.png";
import img4 from "../../assets/assets/brands/moonstar.png";
import img5 from "../../assets/assets/brands/randstad.png";
import img6 from "../../assets/assets/brands/start.png";
import img7 from "../../assets/assets/brands/start-people 1.png";

import { Sparkles, ArrowUpRight } from "lucide-react";

const brandImage = [
  { image: img1, name: "Amazon Vector" },
  { image: img2, name: "Amazon" },
  { image: img3, name: "Casio" },
  { image: img4, name: "Moonstar" },
  { image: img5, name: "Randstad" },
  { image: img6, name: "Start" },
  { image: img7, name: "Start People" },
];

const Brand = () => {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/60 px-4 py-16 sm:py-20 md:px-10">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-28 top-0 -z-10 h-64 w-64 rounded-full bg-blue-300/15 blur-[90px]" />

      <div className="pointer-events-none absolute -right-28 bottom-0 -z-10 h-72 w-72 rounded-full bg-indigo-300/15 blur-[100px]" />

      <div className="mx-auto max-w-7xl">

        {/* ================= SECTION HEADER ================= */}
        <div className="mb-12 text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md">
            <Sparkles size={15} className="text-blue-600" />

            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
              Our Partners
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            Trusted by{" "}
            <span className="text-blue-600">
              Leading Brands
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Building connections with recognized brands to create
            convenient, reliable, and better delivery experiences.
          </p>

          {/* Decorative underline */}
          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 hover:w-28" />

        </div>

        {/* ================= BRAND MARQUEE ================= */}
        <div className="group relative">

          {/* Left fade */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent sm:w-24" />

          {/* Right fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-blue-50/60 to-transparent sm:w-24" />

          {/* Marquee viewport */}
          <div
            className="overflow-hidden py-5"
            aria-label="Brand logos"
          >
            <div className="brand-marquee-track flex w-max items-center gap-5 sm:gap-7 md:gap-9">

              {/* First set */}
              <div className="flex shrink-0 items-center gap-5 sm:gap-7 md:gap-9">
                {brandImage.map((brand, index) => (
                  <div
                    key={`brand-${index}`}
                    className="brand-card group/card flex h-24 w-36 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white/90 px-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-900/10 sm:h-28 sm:w-44"
                  >
                    <img
                      src={brand.image}
                      alt={brand.name}
                      loading="lazy"
                      className="max-h-12 max-w-full object-contain opacity-60 grayscale transition-all duration-500 group-hover/card:scale-110 group-hover/card:opacity-100 group-hover/card:grayscale-0 sm:max-h-14"
                    />
                  </div>
                ))}
              </div>

              {/* Duplicate set for seamless scrolling */}
              <div
                className="flex shrink-0 items-center gap-5 sm:gap-7 md:gap-9"
                aria-hidden="true"
              >
                {brandImage.map((brand, index) => (
                  <div
                    key={`brand-duplicate-${index}`}
                    className="brand-card group/card flex h-24 w-36 shrink-0 items-center justify-center rounded-2xl border border-slate-200/70 bg-white/90 px-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-900/10 sm:h-28 sm:w-44"
                  >
                    <img
                      src={brand.image}
                      alt=""
                      loading="lazy"
                      className="max-h-12 max-w-full object-contain opacity-60 grayscale transition-all duration-500 group-hover/card:scale-110 group-hover/card:opacity-100 group-hover/card:grayscale-0 sm:max-h-14"
                    />
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

        {/* ================= BOTTOM MESSAGE ================= */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">

          <p className="text-sm text-slate-500">
            Together, making delivery experiences better.
          </p>

          <span className="hidden h-1 w-1 rounded-full bg-blue-400 sm:block" />

          <div className="group inline-flex cursor-default items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors duration-300 hover:text-blue-800">
            Explore our services

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </div>

        </div>

      </div>

      {/* ================= MARQUEE ANIMATION ================= */}
      <style>{`
        .brand-marquee-track {
          animation: brand-scroll 30s linear infinite;
          will-change: transform;
        }

        .group:hover .brand-marquee-track,
        .group:focus-within .brand-marquee-track {
          animation-play-state: paused;
        }

        @keyframes brand-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 0.625rem));
          }
        }

        @media (min-width: 640px) {
          @keyframes brand-scroll {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(calc(-50% - 0.875rem));
            }
          }
        }

        @media (min-width: 768px) {
          @keyframes brand-scroll {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(calc(-50% - 1.125rem));
            }
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-marquee-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>

    </section>
  );
};

export default Brand;
