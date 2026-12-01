
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  GitCompareArrows,
  Boxes,
  Database,
  ShieldCheck,
  BarChart3,
  ClipboardList,
  RefreshCw,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "FINANCIAL TECHNOLOGY",
    title: "Financial Reconciliation System",
    description:
      "A financial reconciliation platform designed to simplify transaction matching across multiple financial data sources, identify discrepancies and provide clear reconciliation reports.",
    features: [
      "Automated transaction matching",
      "Financial discrepancy detection",
      "Multi-source transaction imports",
      "Reconciliation reports and analytics",
    ],
    technologies: ["React", "Python", "FastAPI", "PostgreSQL"],
    icon: GitCompareArrows,
    accent: "blue",
    href: "#contact",
  },
  {
    number: "02",
    category: "BUSINESS MANAGEMENT",
    title: "Advanced Inventory Management System",
    description:
      "A business inventory solution designed to improve stock visibility, streamline inventory operations and help businesses maintain better control over their products and resources.",
    features: [
      "Inventory and stock management",
      "Stock movement monitoring",
      "Inventory reporting",
      "Improved operational visibility",
    ],
    technologies: ["React", "JavaScript", "Database", "API Integration"],
    icon: Boxes,
    accent: "indigo",
    href: "#contact",
  },
];

const visualStyles = {
  blue: {
    background: "from-blue-950 via-blue-800 to-blue-600",
    icon: "bg-blue-500/20 text-blue-200",
    badge: "bg-blue-100 text-blue-700",
    accent: "text-blue-600",
  },
  indigo: {
    background: "from-indigo-950 via-indigo-800 to-blue-600",
    icon: "bg-indigo-400/20 text-indigo-200",
    badge: "bg-indigo-100 text-indigo-700",
    accent: "text-indigo-600",
  },
};

function ReconciliationVisual() {
  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950 via-blue-800 to-blue-600 p-6 text-white sm:p-8">
      <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-white/10" />
      <div className="absolute -right-4 -top-8 h-44 w-44 rounded-full border border-white/10" />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <GitCompareArrows size={25} />
            </div>
            <div>
              <p className="text-xs text-blue-200">FINANCIAL SYSTEM</p>
              <h3 className="font-bold">Reconciliation</h3>
            </div>
          </div>
          <ShieldCheck size={25} className="text-blue-200" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
            <Database size={21} className="text-blue-200" />
            <p className="mt-3 text-xs text-blue-200">Data Source A</p>
            <p className="mt-1 font-bold">Transactions</p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
            <Database size={21} className="text-blue-200" />
            <p className="mt-3 text-xs text-blue-200">Data Source B</p>
            <p className="mt-1 font-bold">Transactions</p>
          </div>
        </div>

        <div className="my-4 flex items-center justify-center gap-3">
          <div className="h-px flex-1 bg-white/30" />
          <div className="rounded-full bg-white p-3 text-blue-700 shadow-lg">
            <GitCompareArrows size={21} />
          </div>
          <div className="h-px flex-1 bg-white/30" />
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white/15 p-4">
          <div>
            <p className="text-xs text-blue-200">Reconciliation Engine</p>
            <p className="mt-1 text-sm font-bold">Matching & Analysis</p>
          </div>
          <RefreshCw size={23} className="text-blue-200" />
        </div>
      </div>
    </div>
  );
}

function InventoryVisual() {
  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-600 p-6 text-white sm:p-8">
      <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full border border-white/10" />
      <div className="absolute -bottom-10 right-0 h-44 w-44 rounded-full border border-white/10" />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <Boxes size={25} />
            </div>
            <div>
              <p className="text-xs text-indigo-200">BUSINESS SYSTEM</p>
              <h3 className="font-bold">Inventory Management</h3>
            </div>
          </div>
          <ClipboardList size={25} className="text-indigo-200" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <Boxes size={22} className="text-indigo-200" />
            <p className="mt-3 text-xs text-indigo-200">Inventory</p>
            <p className="mt-1 font-bold">Stock Control</p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <BarChart3 size={22} className="text-indigo-200" />
            <p className="mt-3 text-xs text-indigo-200">Monitoring</p>
            <p className="mt-1 font-bold">Stock Reports</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-white/15 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-indigo-200">Inventory Operations</p>
              <p className="mt-1 font-bold">Centralized Stock Management</p>
            </div>
            <RefreshCw size={23} className="text-indigo-200" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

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
              Our Projects
            </span>
            <span className="h-px w-10 bg-blue-300" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
            Solutions Built to Solve Real Business Challenges
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600">
            Explore some of the software solutions developed to
            simplify business operations, improve efficiency and
            support digital transformation.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}
        <div className="space-y-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const styles = visualStyles[project.accent];

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm lg:grid-cols-2"
              >
                {/* PROJECT VISUAL */}
                <div className={`${index === 1 ? "lg:order-2" : ""} p-4 sm:p-6`}>
                  {index === 0 ? (
                    <ReconciliationVisual />
                  ) : (
                    <InventoryVisual />
                  )}
                </div>

                {/* PROJECT DETAILS */}
                <div className={`flex flex-col justify-center p-6 sm:p-9 lg:p-10 ${index === 1 ? "lg:order-1" : ""}`}>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-4 py-2 text-[10px] font-extrabold tracking-wider ${styles.badge}`}>
                      {project.category}
                    </span>

                    <span className="text-sm font-extrabold text-slate-200">
                      {project.number}
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <Icon size={27} className={styles.accent} />
                    <h3 className="text-2xl font-extrabold leading-tight text-slate-900">
                      {project.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-6">
                    <h4 className="text-sm font-extrabold text-slate-800">
                      Key Capabilities
                    </h4>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-5 text-slate-600"
                        >
                          <ShieldCheck
                            size={16}
                            className={`mt-0.5 shrink-0 ${styles.accent}`}
                          />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-slate-100 pt-5">
                    <p className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      Technology Stack
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={project.href}
                    className={`mt-7 inline-flex w-fit items-center gap-2 text-sm font-bold ${styles.accent} transition hover:gap-3`}
                  >
                    Discuss a Similar Solution
                    <ArrowUpRight size={18} />
                  </a>
                </div>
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
          className="mt-14 rounded-2xl border border-blue-100 bg-blue-50 p-8 text-center md:p-10"
        >
          <h3 className="text-2xl font-extrabold text-slate-900">
            Have a Business Challenge to Solve?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
            Let's discuss your idea and explore how a custom
            software solution can help your organization.
          </p>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Start Your Project
            <ArrowRight size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
