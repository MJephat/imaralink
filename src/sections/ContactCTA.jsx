
import { ArrowRight, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

function ContactCTA() {
  return (
    <section id="contact" className="bg-blue-700 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-10"
        >
          <div className="max-w-2xl">
            <span className="text-blue-700 font-semibold text-sm uppercase tracking-wider">
              Let's work together
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-4 leading-tight">
              Ready to move your business forward?
            </h2>

            <p className="text-slate-600 mt-5 text-lg leading-relaxed">
              Let's discuss how the right technology can simplify your
              operations, connect your systems, and help your business grow.
            </p>
          </div>

          <div className="flex flex-col gap-4 w-full lg:w-auto">
            <a
              href="mailto:info@imaralinks.com"
              className="inline-flex items-center justify-center gap-3 bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-800 transition"
            >
              Start a Conversation
              <ArrowRight size={20} />
            </a>

            <a
              href="mailto:info@imaralinks.com"
              className="flex items-center gap-3 text-slate-600 hover:text-blue-700 transition"
            >
              <Mail size={18} />
              imaralink.tech@gmail.com
            </a>

            <a
              href="tel:+254700000000"
              className="flex items-center gap-3 text-slate-600 hover:text-blue-700 transition"
            >
              <Phone size={18} />
              +254 713805349
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactCTA;
