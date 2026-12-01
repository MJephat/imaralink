import { motion } from "framer-motion";
import { ArrowRight, Code2, ShieldCheck, Zap } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=90"
          alt=""
          className="h-full w-full object-cover object-center opacity-20"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-blue-50/70" />
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-200/30 blur-3xl" />

      {/* NAVIGATION */}
      <header className="relative z-20 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-700">
              <Code2 className="text-white" size={20} />
            </div>

            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              iMara<span className="text-blue-700">Links</span>
            </span>
          </a>

          {/* Navigation */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="text-blue-700">
              Home
            </a>
            <a href="#about" className="transition hover:text-blue-700">
              About
            </a>
            <a href="#services" className="transition hover:text-blue-700">
              Services
            </a>
            <a href="#projects" className="transition hover:text-blue-700">
              Solutions
            </a>
            <a href="#contact" className="transition hover:text-blue-700">
              Contact
            </a>
          </nav>

          {/* CTA */}
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 sm:inline-flex"
          >
            Get Started
            <ArrowRight size={16} />
          </a>

        </div>
      </header>

      {/* HERO CONTENT */}
      <div className="relative mx-auto grid min-h-[480px] max-w-7xl items-center gap-8 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >

          {/* Label */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />

            <span className="text-xs font-semibold tracking-wide text-blue-700">
              Technology & Digital Innovation
            </span>
          </div>

          {/* Heading */}
            <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Building Digital Solutions{" "}
            <span className="text-blue-700">
              That Move Businesses Forward.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            We develop innovative software solutions that simplify business
            operations, connect systems, and help organizations grow in a
            rapidly evolving digital world.
          </p>

          {/* Benefits */}
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-700">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-blue-600" />
              Reliable Solutions
            </div>

            <div className="flex items-center gap-2">
              <Zap size={17} className="text-blue-600" />
              Business Automation
            </div>

            <div className="flex items-center gap-2">
              <Code2 size={17} className="text-blue-600" />
              Custom Software
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
            >
              Get Started
              <ArrowRight size={18} />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-blue-700 transition hover:border-blue-700 hover:bg-blue-50"
            >
              Explore Solutions
            </a>

          </div>

          {/* Bottom text */}
          <div className="mt-7 flex items-center gap-2 text-sm text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            Technology built around your business needs.
          </div>

        </motion.div>

        {/* RIGHT SIDE - TECHNOLOGY VISUAL */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative hidden h-[450px] items-center justify-center lg:flex"
        >

          {/* Visual background */}
         <div className="absolute inset-0 rounded-full bg-blue-100/60 blur-3xl" />

            <div className="relative h-full w-full">

            {/* Main technology image */}
                <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=90"
                    alt="Laptop displaying a software development workspace"
                    className="absolute inset-0 h-full w-full object-contain"
                    style={{
                    maskImage:
                        "radial-gradient(ellipse at center, black 55%, transparent 100%)",
                    WebkitMaskImage:
                        "radial-gradient(ellipse at center, black 55%, transparent 100%)",
                    }}
                />

             {/* Soft blue blending overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-50/10 via-transparent to-blue-100/20" />

                {/* Floating card - integrations */}
                <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute left-4 top-12 rounded-xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur-md"
                >
               <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-100 p-2">
                    <Code2 size={22} className="text-blue-700" />
                </div>

                <div>
                    <p className="text-sm font-bold text-slate-800">
                    Smart Integrations
                    </p>
                    <p className="text-xs text-slate-500">
                    Connected systems
                    </p>
                </div>
                </div>
            </motion.div>

            {/* Floating card - automation */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-12 right-0 rounded-xl border border-white/80 bg-white/90 p-4 shadow-xl backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-100 p-2">
                  <Zap size={22} className="text-green-600" />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Business Automation
                  </p>
                  <p className="text-xs text-slate-500">
                    Faster workflows
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;