
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Landmark,
  HeartPulse,
  Smartphone,
  Globe,
  ShieldCheck,
  Zap,
  Cloud,
  BarChart3,
} from "lucide-react";

const technologies = [
  { icon: Code2, title: "Software", color: "text-blue-600" },
  { icon: Landmark, title: "Banking", color: "text-indigo-600" },
  { icon: HeartPulse, title: "Healthcare", color: "text-sky-600" },
  { icon: Globe, title: "Web Solutions", color: "text-blue-500" },
];

const floatingIcons = [
  { icon: Code2, position: "left-0 top-12", delay: 0 },
  { icon: Landmark, position: "right-2 top-0", delay: 0.5 },
  { icon: HeartPulse, position: "right-0 bottom-24", delay: 1 },
  { icon: Smartphone, position: "left-4 bottom-8", delay: 1.5 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/70 to-sky-50 pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-100/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2 lg:px-8">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Innovative Software Solutions
            </span>
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-950 sm:text-5xl lg:text-[62px]">
            Building Digital Solutions That Move{" "}
            <span className="bg-gradient-to-r from-blue-600 to-sky-500 bg-clip-text text-transparent">
              Businesses Forward.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
            We design, develop and integrate innovative software
            solutions that help businesses operate smarter, automate
            processes and achieve more.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:bg-blue-700"
            >
              Explore Our Services
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-7 py-4 font-bold text-blue-700 transition hover:border-blue-600 hover:bg-blue-50"
            >
              Let's Talk
            </a>
          </div>

          {/* TRUST POINTS */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4">
            {[
              { icon: ShieldCheck, text: "Trusted Technology Partner" },
              { icon: Zap, text: "Reliable Solutions" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-sm font-semibold text-slate-600"
              >
                <item.icon size={19} className="text-blue-600" />
                {item.text}
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT TECHNOLOGY VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl"
        >
          {/* GLOW */}
          <div className="absolute inset-10 rounded-full bg-blue-300/30 blur-3xl" />

          {/* MAIN DASHBOARD */}
          <div className="relative rounded-[2rem] border border-white bg-white/80 p-5 shadow-2xl shadow-blue-200/50 backdrop-blur-xl sm:p-7">

            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  iMaraLinks Technology
                </p>
                <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                  Connected Solutions
                </h2>
              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Cloud size={27} />
              </div>
            </div>

            {/* MAIN FEATURE */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 p-6 text-white">
              <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full border border-white/20" />
              <div className="absolute -right-2 -top-4 h-28 w-28 rounded-full border border-white/20" />

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/15 p-3">
                    <Code2 size={29} />
                  </div>
                  <div>
                    <p className="text-sm text-blue-100">
                      Digital transformation
                    </p>
                    <h3 className="text-xl font-bold">
                      Smart Business Technology
                    </h3>
                  </div>
                </div>

                <div className="mt-8 flex items-end justify-between">
                  <div>
                    <p className="text-sm text-blue-100">
                      Built around your business
                    </p>
                    <p className="mt-1 text-2xl font-extrabold">
                      Innovation. Integration.
                    </p>
                  </div>
                  <BarChart3 size={45} className="text-blue-200" />
                </div>
              </div>
            </div>

            {/* TECHNOLOGY CARDS */}
            <div className="mt-5 grid grid-cols-2 gap-4">
              {technologies.map((item, index) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -5 }}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <item.icon
                    size={27}
                    className={`${item.color} mb-3`}
                  />
                  <p className="font-bold text-slate-800">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Digital solutions
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="rounded-lg bg-white p-2 text-blue-600">
                <ShieldCheck size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">
                  Technology you can rely on
                </p>
                <p className="text-xs text-slate-500">
                  Solutions designed for business growth
                </p>
              </div>
            </div>
          </div>

          {/* FLOATING ICONS */}
          {floatingIcons.map((item, index) => (
            <motion.div
              key={index}
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: item.delay,
              }}
              className={`absolute ${item.position} z-20 hidden rounded-2xl border border-blue-100 bg-white p-4 text-blue-600 shadow-xl sm:block`}
            >
              <item.icon size={25} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
