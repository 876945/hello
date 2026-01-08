import React from "react";

const Footer = () => {
  return (
    <footer
      className="
        relative overflow-hidden
        bg-linear-to-br
        from-slate-900 via-gray-900 to-black
        dark:from-black dark:via-gray-950 dark:to-black
        text-gray-300
        pt-16 pb-8 px-6
      "
    >
      {/* Glow effects */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-pink-600 rounded-full blur-3xl opacity-20"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Grid */}
        <div className="grid gap-10 md:grid-cols-4 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Saugat
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Building modern, fast and scalable web applications
              with clean design and powerful technology.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-white transition">About</a></li>
              <li><a href="#services" className="hover:text-white transition">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              <li>React Development</li>
              <li>Node.js Backend</li>
              <li>MongoDB Database</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 Nepal</li>
              <li>📧 saugat55@gmail.com</li>
              <li>📞 +977-9707909854</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-500">
          © {new Date().getFullYear()} Saugat. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
