
const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Interests", href: "#interests" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080D0A] text-[#F7F5EF] border-t border-[#D8AE63]/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 pt-12 pb-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-10">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-block text-3xl font-bold tracking-widest hover:text-[#D8AE63] transition duration-300"
            >
              ALISHA<span className="text-[#D8AE63]">.</span>
            </a>

            <p className="text-sm text-gray-400 mt-4 leading-7 max-w-xs">
              Zoologist, Science Educator & Frontend Developer.
              Bringing science, education and technology together.
            </p>

            <div className="w-12 h-[2px] bg-[#D8AE63] rounded-full mt-5" />
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D8AE63] mb-5">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-[#D8AE63] hover:translate-x-1 transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D8AE63] mb-5">
              Contact Information
            </h3>

            <a
              href="mailto:alishaijaz7790@gmail.com"
              className="flex items-start gap-3 text-sm text-gray-400 hover:text-[#D8AE63] transition duration-300"
            >
              <span className="text-[#D8AE63] text-lg">✉</span>
              <span className="break-all">
                alishaijaz7790@gmail.com
              </span>
            </a>

            <p className="flex items-center gap-3 text-sm text-gray-400 mt-4">
              <span className="text-[#D8AE63] text-lg">📍</span>
              Bangla Gogera
            </p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
            © 2026 Alisha Ijaz. All rights reserved.
          </p>

          <a
            href="#home"
            className="group flex items-center gap-2 text-sm text-gray-400 hover:text-[#D8AE63] transition duration-300"
          >
            Back to Top
            <span className="text-[#D8AE63] group-hover:-translate-y-1 transition-transform duration-300">
              ↑
            </span>
          </a>
        </div>

      </div>
    </footer>
  );
}
