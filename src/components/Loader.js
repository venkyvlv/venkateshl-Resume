import React, { useEffect, useState } from "react";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress((current) => {
        const next = Math.min(current + 4, 100);
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(() => setCompleted(true), 120);
          window.setTimeout(() => onComplete(), 520);
        }
        return next;
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] overflow-hidden bg-[#07111f] transition-all duration-500 ${
        completed ? "scale-[1.03] opacity-0" : "scale-100 opacity-100"
      }`}
    >
      <div className="absolute left-[-12%] top-[-15%] h-[420px] w-[420px] rounded-full bg-[#3b82f6]/15 blur-[110px]" />
      <div className="absolute bottom-[-12%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[#f4c430]/12 blur-[110px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative flex h-full items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="relative flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
            <div className="absolute inset-0 rounded-full border border-white/[0.08]" />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(#f4c430 ${progress * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
                mask: "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 0)",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 4px), #000 0)",
              }}
            />
            <div className="absolute inset-[12px] rounded-full border border-[#3b82f6]/25 bg-white/[0.035] backdrop-blur-md" />

            <div className="relative text-center">
              <p className="text-5xl font-black leading-none tracking-[-0.12em] text-white sm:text-6xl">
                VL
              </p>
              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.28em] text-[#f4c430]">
                Portfolio
              </p>
            </div>

            <span className="absolute -right-1 top-5 h-3 w-3 rounded-full bg-[#60a5fa] shadow-[0_0_18px_rgba(96,165,250,0.9)]" />
          </div>

          <div className="mt-8 w-[220px] sm:w-[260px]">
            <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em]">
              <span className="text-slate-500">Loading experience</span>
              <span className="text-[#f4c430]">{progress}%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#3b82f6] to-[#f4c430] transition-[width] duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.32em] text-slate-600">
        React.js · UI/UX · Front-End
      </p>
    </div>
  );
};

export default Loader;
