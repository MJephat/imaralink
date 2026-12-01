
import { motion } from "framer-motion";
import {
  Landmark,
  HeartPulse,
  GraduationCap,
  BriefcaseBusiness,
  ArrowRight,
  ShieldCheck,
  Stethoscope,
  CreditCard,
  BookOpen,
  Building2,
} from "lucide-react";

const industries = [
  {
    icon: Landmark,
    title: "Finance & Banking",
    subtitle: "Smarter Financial Operations",
    description:
      "We develop financial technology solutions that streamline transactions, improve financial visibility and connect business systems with banking platforms.",
    solutions: [
      "Banking and payment integrations",
      "Financial reconciliation systems",
      "Transaction management",
      "Financial reporting and automation",
    ],
    color: "blue",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    subtitle: "Technology for Better Healthcare",
    description:
      "We build digital healthcare systems that help healthcare providers manage patients, appointments, records and day-to-day operations more efficiently.",
    solutions: [
      "Hospital management systems",
      "Patient management platforms",
      "Appointment booking systems",
      "Digital medical records",
    ],
    color: "sky",
  },
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: "Enabling Digital Learning",
    description:
      "We create technology solutions that help educational institutions simplify administration, manage student information and improve operational efficiency.",
    solutions: [
      "School management systems",
      "Student information management",
      "Fee management and tracking",
      "Digital learning platforms",
    ],
    color: "indigo",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business & Enterprise",
    subtitle: "Driving Business Efficiency",
    description:
      "We help businesses modernize operations through custom applications, workflow automation, integrated systems and scalable digital platforms.",
    solutions: [
      "Custom business applications",
      "Inventory and management systems",
      "Workflow automation",
      "Business reporting and analytics",
    ],
    color: "cyan",
  },
];

const colorStyles = {
  blue: {
    icon: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
    accent: "bg-blue-600",
    label: "text-blue-600",
  },
  sky: {
    icon: "bg-sky-50 text-sky-600 group-hover:bg-sky-600",
    accent: "bg-sky-600",
    label: "text-sky-600",
  },
  indigo: {
    icon: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600",
    accent: "bg-indigo-600",
    label: "text-indigo-600",
  },
  cyan: {
    icon: "bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600",
    accent: "bg-cyan-600",
    label: "text-cyan-600",
  },
};

export default function Industries() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-slate-50 py-20 lg:py-28"
    >
      {/* BACKGROUND DECORATION */}
      <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-blue-300" />
            <span className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
              Industries We Serve
            </span>
            <span className="h-px w-10 bg-blue-300" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Technology Solutions Across Industries
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Every industry has unique challenges. We build tailored
            digital solutions that help organizations simplify
            operations, connect systems and achieve more.
          </p>
        </motion.div>

        {/* INDUSTRY CARDS */}
        <div className="grid gap-7 md:grid-cols-2">

          {industries.map((industry, index) => {
            const Icon = industry.icon;
            const styles = colorStyles[industry.color];

            return (
              <motion.article
                key={industry.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 md:p-9"
              >
                {/* TOP ACCENT */}
                <div
                  className={`absolute left-0 top-0 h-1 w-full ${styles.accent} scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100`}
                />

                {/* ICON AND NUMBER */}
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${styles.icon} transition-all duration-300 group-hover:text-white`}
                  >
                    <Icon size={29} />
                  </div>

                  <span className="text-4xl font-extrabold text-slate-100">
                    0{index + 1}
                  </span>
                </div>

                {/* TITLE */}
                <p
                  className={`mt-7 text-xs font-bold uppercase tracking-wider ${styles.label}`}
                >
                  {industry.subtitle}
                </p>

                <h3 className="mt-2 text-2xl font-extrabold text-slate-900">
                  {industry.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {industry.description}
                </p>

                {/* SOLUTIONS */}
                <div className="mt-6 border-t border-slate-100 pt-6">
                  <h4 className="mb-4 text-sm font-extrabold text-slate-800">
                    Our solutions include:
                  </h4>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {industry.solutions.map((solution) => (
                      <div
                        key={solution}
                        className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                      >
                        <ShieldCheck
                          size={15}
                          className={`mt-0.5 shrink-0 ${styles.label}`}
                        />
                        {solution}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={`#contact`}
                  className={`mt-7 inline-flex items-center gap-2 text-sm font-bold ${styles.label} transition-all hover:gap-3`}
                >
                  Discuss Your Project
                  <ArrowRight size={16} />
                </a>
              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-2xl bg-gradient-to-r from-blue-950 via-blue-800 to-blue-600 p-8 text-white shadow-xl shadow-blue-200/50 md:p-12"
        >
          <div className="flex flex-col items-center justify-between gap-7 md:flex-row">

            <div className="max-w-2xl">
              <h3 className="text-2xl font-extrabold md:text-3xl">
                Your Industry. Your Challenges. Our Technology.
              </h3>

              <p className="mt-3 text-sm leading-7 text-blue-100">
                Whatever sector you operate in, let's explore how
                the right software solutions can transform your
                business operations.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Let's Work Together
              <ArrowRight size={17} />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
