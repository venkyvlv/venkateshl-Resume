import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ✅ Zod Schema (phone required)
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(10, "Phone must be exactly 10 digits")
    .max(10, "Phone must be exactly 10 digits")
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters long"),
});

const GetInTouch = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (formData) => {
    setLoading(true);
    setSuccess(null);
    try {
      const response = await fetch("https://formspree.io/f/xyzgjwak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        reset();
        setTimeout(() => setSuccess(null), 5000);
      } else setSuccess(false);
    } catch (error) {
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#07111f] px-6 py-24 sm:px-8 lg:px-12">
      <div className="absolute left-[-10%] top-[-12%] h-[420px] w-[420px] rounded-full bg-[#2f6fed]/20 blur-[110px]" />
      <div className="absolute bottom-[-10%] right-[-8%] h-[380px] w-[380px] rounded-full bg-[#18b78a]/15 blur-[110px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-[#50d7ae]">
            <span className="h-px w-10 bg-[#50d7ae]" />
            Contact
          </p>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let’s build something
            <span className="block text-slate-400">worth remembering.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
            Have a role, project, or idea? Share the details below and let’s
            start a focused conversation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.38fr_0.62fr]">
          <aside className="rounded-2xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#50d7ae]">
              Direct contact
            </p>

            <div className="mt-8 space-y-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Email
                </p>
                <a
                  href="mailto:vlvenky02@gmail.com"
                  className="mt-2 block break-all text-base font-bold text-white transition hover:text-[#71dfbd]"
                >
                  vlvenky02@gmail.com
                </a>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Location
                </p>
                <p className="mt-2 text-base font-bold text-white">
                  Bangalore, India
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Availability
                </p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#50d7ae]/20 bg-[#50d7ae]/10 px-3 py-2 text-xs font-bold text-[#71dfbd]">
                  <span className="h-2 w-2 rounded-full bg-[#50d7ae] shadow-[0_0_12px_rgba(80,215,174,0.9)]" />
                  Open to opportunities
                </p>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm sm:p-8"
          >
            {success === true && (
              <p className="mb-6 rounded-xl border border-[#50d7ae]/20 bg-[#50d7ae]/10 px-4 py-3 text-sm font-semibold text-[#71dfbd]">
                Message sent successfully. Thank you for reaching out.
              </p>
            )}
            {success === false && (
              <p className="mb-6 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm font-semibold text-red-300">
                The message could not be sent. Please try again.
              </p>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Name
                </label>
                <input
                  {...register("name")}
                  type="text"
                  className={`w-full rounded-xl border bg-white/[0.055] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:ring-2 ${
                    errors.name
                      ? "border-red-400/60 focus:ring-red-400/10"
                      : "border-white/10 focus:border-[#50d7ae]/50 focus:ring-[#50d7ae]/10"
                  }`}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="mt-2 text-xs text-red-300">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Email
                </label>
                <input
                  {...register("email")}
                  type="email"
                  className={`w-full rounded-xl border bg-white/[0.055] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:ring-2 ${
                    errors.email
                      ? "border-red-400/60 focus:ring-red-400/10"
                      : "border-white/10 focus:border-[#50d7ae]/50 focus:ring-[#50d7ae]/10"
                  }`}
                  placeholder="name@company.com"
                />
                {errors.email && (
                  <p className="mt-2 text-xs text-red-300">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Phone
                </label>
                <input
                  {...register("phone")}
                  type="tel"
                  className={`w-full rounded-xl border bg-white/[0.055] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:ring-2 ${
                    errors.phone
                      ? "border-red-400/60 focus:ring-red-400/10"
                      : "border-white/10 focus:border-[#50d7ae]/50 focus:ring-[#50d7ae]/10"
                  }`}
                  placeholder="10-digit number"
                />
                {errors.phone && (
                  <p className="mt-2 text-xs text-red-300">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                  Subject
                </label>
                <input
                  {...register("subject")}
                  type="text"
                  className={`w-full rounded-xl border bg-white/[0.055] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:ring-2 ${
                    errors.subject
                      ? "border-red-400/60 focus:ring-red-400/10"
                      : "border-white/10 focus:border-[#50d7ae]/50 focus:ring-[#50d7ae]/10"
                  }`}
                  placeholder="Project or opportunity"
                />
                {errors.subject && (
                  <p className="mt-2 text-xs text-red-300">
                    {errors.subject.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-slate-400">
                Message
              </label>
              <textarea
                {...register("message")}
                rows="5"
                className={`w-full resize-none rounded-xl border bg-white/[0.055] px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-600 transition focus:ring-2 ${
                  errors.message
                    ? "border-red-400/60 focus:ring-red-400/10"
                    : "border-white/10 focus:border-[#50d7ae]/50 focus:ring-[#50d7ae]/10"
                }`}
                placeholder="Tell me about the role, product, timeline, or idea..."
              />
              {errors.message && (
                <p className="mt-2 text-xs text-red-300">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="mt-7 flex items-center justify-between gap-4">
              <p className="hidden text-xs text-slate-500 sm:block">
                Usually responds within 24 hours
              </p>
              {loading ? (
                <div className="loader h-10 w-10" />
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#50d7ae] px-7 py-3.5 text-sm font-bold text-[#07111f] shadow-[0_12px_35px_rgba(80,215,174,0.18)] transition hover:-translate-y-1 hover:bg-[#71dfbd]"
                >
                  Send Message <span aria-hidden="true">↗</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
