import React, { useState } from "react";

const RolesResponiblities = () => {
  const [activeTab, setActiveTab] = useState("skills");

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07111f] px-6 py-24 sm:px-8 lg:px-12">
      <div className="absolute left-[-12%] top-[-15%] h-[420px] w-[420px] rounded-full bg-[#2f6fed]/20 blur-[110px]" />
      <div className="absolute bottom-[-12%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[#18b78a]/15 blur-[110px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-[#50d7ae]">
              <span className="h-px w-10 bg-[#50d7ae]" />
              Capability profile
            </p>
            <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Skills built through
              <span className="block text-slate-400">real delivery.</span>
            </h2>
          </div>

          <div className="flex rounded-xl border border-white/10 bg-white/[0.04] p-1">
            {["skills", "responsibilities"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition ${
                  activeTab === tab
                    ? "bg-[#50d7ae] text-[#07111f]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "skills" ? (
          <div className="grid gap-4 lg:grid-cols-[1.45fr_0.55fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["React.js", 95, "Component architecture", "Hooks & state"],
                ["JavaScript", 95, "Modern ES6+", "Async patterns"],
                ["HTML & CSS", 94, "Semantic markup", "Responsive systems"],
                ["TypeScript", 88, "Type-safe code", "Reusable interfaces"],
                ["Tailwind CSS", 91, "Utility-first UI", "Design systems"],
                ["Git & GitHub", 86, "Version control", "Team workflows"],
              ].map(([name, level, detail, extra], index) => (
                <article
                  key={name}
                  className="group rounded-2xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-[#50d7ae]/40 hover:bg-white/[0.075]"
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div>
                      <p className="text-lg font-bold text-white">{name}</p>
                      <p className="mt-1 text-xs text-slate-500">{detail}</p>
                    </div>
                    <p className="text-2xl font-extrabold text-[#50d7ae]">
                      {level}
                    </p>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2f6fed] to-[#50d7ae] transition-all duration-1000"
                      style={{
                        width: `${level}%`,
                        transitionDelay: `${index * 80}ms`,
                      }}
                    />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                    {extra}
                  </p>
                </article>
              ))}
            </div>

            <aside className="flex flex-col justify-between rounded-2xl border border-[#50d7ae]/20 bg-gradient-to-br from-[#50d7ae]/10 to-white/[0.035] p-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#50d7ae]">
                  Core expertise
                </p>
                <p className="mt-5 text-5xl font-extrabold text-white">Front</p>
                <p className="text-5xl font-extrabold text-slate-500">end.</p>
              </div>
              <div className="mt-12 space-y-3">
                {[
                  "React & Next.js",
                  "UI/UX implementation",
                  "Responsive systems",
                  "Performance focused",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border-t border-white/[0.08] pt-3 text-sm font-semibold text-slate-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#50d7ae]" />
                    {item}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [
                "01",
                "Front-End Development",
                "Build responsive, maintainable interfaces from approved designs.",
              ],
              [
                "02",
                "React.js Development",
                "Create reusable components and predictable application state.",
              ],
              [
                "03",
                "UI/UX Implementation",
                "Turn product requirements into clear, accessible user journeys.",
              ],
              [
                "04",
                "Performance Optimization",
                "Improve load speed, rendering, and user experience.",
              ],
              [
                "05",
                "Version Control",
                "Maintain organized codebases using Git and GitHub workflows.",
              ],
              [
                "06",
                "Team Collaboration",
                "Collaborate with designers and developers for consistent delivery.",
              ],
              [
                "07",
                "Code Quality",
                "Write clean, readable, and reusable front-end code.",
              ],
              [
                "08",
                "Testing & Debugging",
                "Identify issues, validate features, and prevent regressions.",
              ],
              [
                "09",
                "Release Support",
                "Prepare production builds and support smooth deployments.",
              ],
            ].map(([number, title, description]) => (
              <article
                key={title}
                className="group min-h-[210px] rounded-2xl border border-white/10 bg-white/[0.045] p-7 transition duration-500 hover:-translate-y-1 hover:border-[#50d7ae]/40"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-widest text-slate-600">
                    {number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#50d7ae] opacity-60 shadow-[0_0_12px_rgba(80,215,174,0.8)]" />
                </div>
                <h3 className="mb-3 text-lg font-bold text-white group-hover:text-[#71dfbd]">
                  {title}
                </h3>
                <p className="text-sm leading-6 text-slate-400">
                  {description}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default RolesResponiblities;
