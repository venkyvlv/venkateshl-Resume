import React from "react";

const About = () => {
  const scrollToContact = () => {
    document
      .getElementById("GetinTouch")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07111f] px-6 py-24 sm:px-8 lg:px-12">
      <div className="absolute left-[-12%] top-[-15%] h-[420px] w-[420px] rounded-full bg-[#3b82f6]/15 blur-[110px]" />
      <div className="absolute bottom-[-12%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[#f4c430]/12 blur-[110px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-[#f4c430]">
              <span className="h-px w-10 bg-[#f4c430]" />
              About me
            </p>

            <h2 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Building interfaces that feel
              <span className="block text-slate-400">
                clear, fast and human.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="text-sm leading-7 text-slate-400 sm:text-base">
              I’m Venkatesh L, a React.js Front-End Developer and UI/UX-oriented
              engineer based in Bangalore. I transform product ideas into
              polished, accessible and maintainable digital experiences.
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#f4c430]/15 bg-[#f4c430]/[0.06] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-[#f4c430] shadow-[0_0_12px_rgba(244,196,48,0.9)]" />
              <span className="text-xs font-bold text-slate-200">
                Available for full-time and freelance opportunities
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <article className="rounded-2xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#f4c430]">
              Professional profile
            </p>
            <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-200 sm:text-2xl sm:leading-10">
              I build scalable front-end applications with React.js, JavaScript,
              TypeScript and modern CSS. My approach combines clean
              architecture, responsive design and practical UI/UX thinking.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ["React.js", "Reusable UI"],
                ["UI/UX", "User focused"],
                ["Responsive", "Device ready"],
              ].map(([title, subtitle]) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/[0.08] bg-black/10 px-4 py-5"
                >
                  <p className="text-lg font-extrabold text-white">{title}</p>
                  <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="rounded-2xl border border-[#3b82f6]/20 bg-gradient-to-br from-[#3b82f6]/10 to-[#f4c430]/[0.04] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#60a5fa]">
              What I bring
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Clean component architecture",
                "Responsive & accessible UI",
                "Performance-conscious delivery",
                "Clear Git/GitHub workflows",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-b border-white/[0.08] pb-4 text-sm font-semibold text-slate-300"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#f4c430] shadow-[0_0_12px_rgba(244,196,48,0.7)]" />
                  {item}
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr_auto]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Email
            </p>
            <a
              href="mailto:vlvenky02@gmail.com"
              className="mt-2 block break-all text-sm font-bold text-white transition hover:text-[#60a5fa]"
            >
              vlvenky02@gmail.com
            </a>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Location
            </p>
            <p className="mt-2 text-sm font-bold text-white">
              Bangalore, India
            </p>
          </div>

          <div className="flex items-center rounded-2xl border border-white/10 bg-white/[0.035] p-3 md:min-w-[260px]">
            <button
              type="button"
              onClick={scrollToContact}
              className="flex h-full w-full items-center justify-between rounded-xl bg-[#f4c430] px-5 py-4 text-sm font-bold text-[#07111f] transition hover:bg-[#60a5fa]"
            >
              Start a Conversation
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
