import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import portrait from "../assets/venky-prpic.jpg";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaRobot,
  FaSearch,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiRedux,
  SiNextdotjs,
  SiTypescript,
} from "react-icons/si";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const workingAs = [
    "Front End Developer",
    "UI Developer",
    "UX Designer",
    "React.js Developer",
    "Freelancer",
  ];

  const techLogos = [
    { icon: <FaReact className="text-[#61DAFB]" />, name: "React" },
    {
      icon: <SiNextdotjs className="text-black dark:text-white" />,
      name: "Next.js",
    },
    { icon: <FaJs className="text-[#F7DF1E]" />, name: "JavaScript" },
    { icon: <SiTypescript className="text-[#3178C6]" />, name: "TypeScript" },
    { icon: <FaHtml5 className="text-[#E34F26]" />, name: "HTML5" },
    { icon: <FaCss3Alt className="text-[#1572B6]" />, name: "CSS3" },
    { icon: <SiTailwindcss className="text-[#38BDF8]" />, name: "TailwindCSS" },
    { icon: <SiRedux className="text-[#764ABC]" />, name: "Redux" },
    { icon: <FaGitAlt className="text-[#F05032]" />, name: "Git" },
    { icon: <FaGithub className="text-[#181717]" />, name: "GitHub" },
  ];

  const submitBannerSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    window.dispatchEvent(
      new CustomEvent("portfolio-chat-search", { detail: { query } }),
    );
    setSearchQuery("");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07111f] px-6 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="absolute left-[-12%] top-[-15%] h-[420px] w-[420px] rounded-full bg-[#3b82f6]/15 blur-[110px]" />
      <div className="absolute bottom-[-12%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[#f4c430]/12 blur-[110px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-3xl text-left">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-[#f4c430]">
            <span className="h-px w-10 bg-[#f4c430]" />
            Front-end portfolio
          </p>

          <h1 className="text-5xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            Venkatesh L.
          </h1>

          <div className="mt-6 min-h-[44px] text-xl font-bold sm:text-2xl lg:text-3xl">
            <span className="text-slate-400">I’m a </span>
            <span className="text-[#f4c430]">
              <Typewriter
                words={workingAs}
                loop
                cursor
                cursorStyle="_"
                typeSpeed={60}
                deleteSpeed={40}
                delaySpeed={1000}
              />
            </span>
          </div>

          <p className="mt-7 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            I build fast, accessible and polished digital experiences using
            React.js, modern JavaScript and thoughtful UI/UX principles.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:vlvenky02@gmail.com?subject=Hiring%20Opportunity"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#f4c430] px-7 py-3.5 text-sm font-bold text-[#07111f] shadow-[0_12px_35px_rgba(244,196,48,0.18)] transition hover:-translate-y-1 hover:bg-[#60a5fa]"
            >
              Hire Me
            </a>
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-[#f4c430]/40 hover:text-[#60a5fa]"
            >
              Explore My Work
            </a>
          </div>

          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
            {[
              ["React.js", "Development"],
              ["UI/UX", "Implementation"],
              ["Responsive", "Web Apps"],
            ].map(([title, subtitle]) => (
              <div
                key={title}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-4 text-center backdrop-blur-sm"
              >
                <p className="text-sm font-extrabold text-white">{title}</p>
                <p className="mt-1 text-[10px] text-slate-500 sm:text-xs">
                  {subtitle}
                </p>
              </div>
            ))}
          </div>

          <form
            onSubmit={submitBannerSearch}
            className="mt-8 flex max-w-2xl items-center rounded-full border border-white/10 bg-white/[0.07] p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl focus-within:border-[#f4c430]/50"
          >
            <span className="ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4c430] text-[#07111f]">
              <FaRobot />
            </span>
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              type="search"
              aria-label="Ask the portfolio assistant"
              placeholder="Ask about skills, React.js or availability..."
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 sm:text-base"
            />
            <button
              type="submit"
              aria-label="Ask AI"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#3b82f6] text-white transition hover:scale-105 hover:bg-[#60a5fa]"
            >
              <FaSearch />
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-2">
            {[
              "React.js skills",
              "Hiring availability",
              "Contact Venkatesh",
            ].map((query) => (
              <button
                key={query}
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("portfolio-chat-search", {
                      detail: { query },
                    }),
                  )
                }
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-400 transition hover:border-[#f4c430]/40 hover:text-[#f4c430]"
              >
                {query}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-5 rounded-[2rem] border border-[#f4c430]/15" />
          <div className="absolute -right-8 top-12 h-32 w-32 rounded-full border border-[#3b82f6]/25" />
          <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#3b82f6]/10 to-[#f4c430]/5 sm:min-h-[620px] lg:min-h-[680px]">
            <img
              src={portrait}
              alt="Venkatesh L"
              className="absolute inset-0 h-full w-full object-cover object-center drop-shadow-[0_30px_45px_rgba(0,0,0,0.45)]"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07111f] to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-full border border-white/10 bg-[#07111f]/80 px-4 py-2 backdrop-blur-md">
              <p className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <span className="h-2 w-2 rounded-full bg-[#f4c430] shadow-[0_0_12px_rgba(244,196,48,0.9)]" />
                Available for opportunities
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-10 max-w-7xl overflow-hidden border-y border-white/[0.08] py-5">
        <div className="scroll-track">
          <div className="scroll-inner flex items-center gap-8 px-4 sm:gap-12">
            {[...techLogos, ...techLogos].map((tech, index) => (
              <div
                key={`${tech.name}-${index}`}
                className="flex min-w-[92px] items-center justify-center gap-2 text-slate-300"
              >
                <span className="text-xl">{tech.icon}</span>
                <span className="text-xs font-semibold">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
