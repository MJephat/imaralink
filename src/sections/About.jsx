
import { motion } from "framer-motion";
import {
  ArrowRight,
  Target,
  Lightbulb,
  ShieldCheck,
  Code2,
  Network,
  CheckCircle2,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We embrace modern technologies to create smarter and more effective business solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability",
    description:
      "We prioritize secure, dependable and scalable systems that businesses can trust.",
  },
  {
    icon: Target,
    title: "Client Focus",
    description:
      "We understand your challenges and develop solutions around your actual business needs.",
  },
];

const capabilities = [
  "Custom business application development",
  "Financial and banking system integrations",
  "Business process automation",
  "Modern website design and development",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* SECTION INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
            About iMaraLinks
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-4xl">
            Technology That Works For Your Business.
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            We are a software solutions company focused on helping
            businesses, SMEs and institutions use technology to
            improve operations, connect systems and achieve their
            goals.
          </p>
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* LEFT: IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-3xl border-l-4 border-t-4 border-blue-500" />

            <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-blue-100">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
                alt="Professionals collaborating on business technology"
                className="h-[350px] w-full object-cover sm:h-[450px]"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-semibold text-blue-100">
                  iMaraLinks
                </p>
                <h3 className="mt-1 text-2xl font-extrabold">
                  Building the Future Through Technology.
                </h3>
              </div>
            </div>

            {/* FLOATING TECHNOLOGY CARD */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -right-3 flex items-center gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:-right-7"
            >
              <div className="rounded-xl bg-blue-600 p-3 text-white">
                <Network size={25} />
              </div>

              <div>
                <p className="font-extrabold text-slate-900">
                  Connected Solutions
                </p>
                <p className="text-xs text-slate-500">
                  Technology for business growth
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="pt-5 lg:pt-0"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
              <Code2 size={15} />
              Your Technology Partner
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl">
              More Than Software Development.
              <span className="text-blue-600">
                {" "}We Deliver Solutions.
              </span>
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              At iMaraLinks, we believe technology should solve
              real problems, simplify complex processes and create
              opportunities for growth.
            </p>

            <p className="mt-4 leading-7 text-slate-600">
              From developing custom applications and modern
              websites to integrating banking platforms and
              automating financial reconciliation, we help
              organizations transform the way they work.
            </p>

            {/* CAPABILITIES */}
            <div className="mt-7 space-y-4">
              {capabilities.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Work With Us
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </div>

        {/* COMPANY VALUES */}
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={25} />
                </div>

                <h3 className="text-lg font-extrabold text-slate-900">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
