import React, { useState, useEffect } from "react";
import { servicesData } from "../utilities/constant";

const Services = () => {
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07111f] px-6 py-24 sm:px-8 lg:px-12">
      <div className="absolute left-[-12%] top-[-15%] h-[420px] w-[420px] rounded-full bg-[#2f6fed]/20 blur-[110px]" />
      <div className="absolute bottom-[-12%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[#18b78a]/15 blur-[110px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div
          className={`mb-14 grid gap-8 transition-all duration-700 md:grid-cols-[1fr_auto] md:items-end ${
            fadeIn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-[#50d7ae]">
              <span className="h-px w-10 bg-[#50d7ae]" />
              Expertise
            </p>
            <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Digital products built
              <span className="block text-slate-400">
                for real-world impact.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-400 md:text-base">
            End-to-end front-end expertise focused on quality, performance,
            accessibility, and maintainable code that supports business growth.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 gap-4 transition-all duration-1000 sm:grid-cols-2 lg:grid-cols-3 ${
            fadeIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {servicesData.map((service, index) => (
            <article
              key={service.title}
              className="group relative min-h-[330px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#50d7ae]/40 hover:bg-white/[0.075] sm:p-8"
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-gradient-to-bl from-[#50d7ae]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="mb-10 flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-xl text-[#50d7ae] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-500 group-hover:scale-105 group-hover:border-[#50d7ae]/30 group-hover:bg-[#50d7ae]/10">
                  <i className={service.icon} />
                </div>
                <span className="font-mono text-xs font-bold tracking-widest text-slate-600">
                  {service.number}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#71dfbd]">
                {service.title}
              </h3>
              <p className="mb-6 min-h-[72px] text-sm leading-6 text-slate-400">
                {service.description}
              </p>

              <ul className="space-y-2 border-t border-white/[0.08] pt-5">
                {service.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-center gap-2 text-xs font-semibold text-slate-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#50d7ae] shadow-[0_0_10px_rgba(80,215,174,0.8)]" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div
          className={`mt-10 flex flex-col gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.07] to-white/[0.03] p-6 sm:p-8 md:flex-row md:items-center md:justify-between ${
            fadeIn ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div>
            <p className="text-lg font-bold text-white">
              Have a product or role in mind?
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Let’s turn your requirements into a polished, reliable experience.
            </p>
          </div>
          <a
            href="mailto:vlvenky02@gmail.com?subject=Project%20or%20Hiring%20Opportunity"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#50d7ae] px-6 py-3 text-sm font-bold text-[#07111f] shadow-[0_12px_35px_rgba(80,215,174,0.18)] transition hover:-translate-y-1 hover:bg-[#71dfbd]"
          >
            Start a Conversation
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
