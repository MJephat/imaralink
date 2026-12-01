import {ArrowUpRight,} from "lucide-react";
import { FaFacebook, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Industries", href: "#industries" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Company */}
          <div>
            <a href="#home" className="text-2xl font-bold">
              iMara<span className="text-blue-500">Links</span>
            </a>

            <p className="text-slate-400 mt-5 leading-relaxed max-w-sm">
              Building Digital Solutions That Move Businesses Forward.
              We help businesses turn ideas into practical technology
              solutions.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-slate-400 hover:text-blue-400 transition"
              >
                <FaLinkedinIn size={20} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="text-slate-400 hover:text-blue-400 transition"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="text-slate-400 hover:text-blue-400 transition"
              >
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Quick Links</h3>

            <ul className="space-y-4">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-white transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Our Services</h3>

            <ul className="space-y-4 text-slate-400">
              <li>Custom Software Development</li>
              <li>Website Development</li>
              <li>Financial Integrations</li>
              <li>Business Automation</li>
              <li>Mobile Applications</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Get in Touch</h3>

            <div className="space-y-4 text-slate-400">
              <p>Nairobi, Kenya</p>
              <a
                href="mailto:info@imaralinks.com"
                className="block hover:text-white transition"
              >
                imaralink.tech@gmail.com
              </a>
              <a
                href="tel:+254700000000"
                className="block hover:text-white transition"
              >
                +254 713805349
              </a>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-blue-400 mt-6 hover:text-blue-300 transition"
            >
              Let's talk <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>
            © {currentYear} iMaraLinks. All rights reserved.
          </p>

          <p>Building technology that moves businesses forward.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
