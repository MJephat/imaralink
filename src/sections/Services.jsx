
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Landmark,
  Database,
  HeartPulse,
  Smartphone,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Tailored software applications designed to streamline operations, solve business challenges and improve productivity.",
    number: "01",
  },
  {
    icon: Globe,
    title: "Website Development & Enhancement",
    description:
      "Modern, responsive and high-performing websites that strengthen your online presence and grow your brand.",
    number: "02",
  },
  {
    icon: Landmark,
    title: "Bank & Payment Integrations",
    description:
      "Seamless integration with banking platforms, payment gateways and financial APIs for secure transactions.",
    number: "03",
  },
  {
    icon: Database,
    title: "Financial Reconciliation Systems",
    description:
      "Intelligent reconciliation solutions that automate transaction matching, exception handling and financial reporting.",
    number: "04",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Management Systems",
    description:
      "Digital healthcare solutions that simplify patient management, appointments, records and healthcare operations.",
    number: "05",
  },
  {
    icon: Smartphone,
    title: "Mobile Application Development",
    description:
      "Powerful and user-friendly mobile applications that connect businesses with customers wherever they are.",
    number: "06",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* SECTION HEADING */}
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
              Our Services
            </span>
            <span className="h-px w-10 bg-blue-300" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Comprehensive Software Solutions
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            From custom software development to complex integrations,
            we deliver innovative technology solutions that help
            businesses work smarter and grow faster.
          </p>
        </motion.div>

        {/* SERVICE CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -7 }}
                className="group relative flex flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60"
              >
                {/* CARD NUMBER */}
                <span className="absolute right-4 top-4 text-xs font-bold text-slate-200 transition group-hover:text-blue-200">
                  {service.number}
                </span>

                {/* ICON */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-200">
                  <Icon size={25} strokeWidth={2.2} />
                </div>

                {/* TITLE */}
                <h3 className="min-h-[48px] text-sm font-extrabold leading-5 text-slate-900 transition group-hover:text-blue-700">
                  {service.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 flex-grow text-xs leading-6 text-slate-500">
                  {service.description}
                </p>

                {/* LEARN MORE */}
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-blue-600 transition-all group-hover:gap-3 hover:text-blue-800"
                >
                  Learn More
                  <ArrowRight size={14} />
                </a>

                {/* BOTTOM ACCENT */}
                <div className="absolute bottom-0 left-5 right-5 h-[2px] scale-x-0 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-x-100" />
              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-7 md:flex-row md:px-10"
        >
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Looking for a solution tailored to your business?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Let's discuss your requirements and build something
              that works for you.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Discuss Your Project
            <ArrowRight size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
