
export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#10251B] text-[#F7F5EF] px-5 sm:px-8 md:px-12 py-12 sm:py-14"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D8AE63] mb-3">
            Get In Touch
          </p>

          <h2 className="text-3xl sm:text-4xl font-semibold">
            Let's <span className="text-[#D8AE63]">Connect</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Email */}
          <a
            href="mailto:alishaijaz7790@gmail.com"
            className="group flex items-center gap-4 p-5 rounded-2xl border border-[#D8AE63]/25 bg-[#183528] hover:border-[#D8AE63] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#D8AE63]/10 flex items-center justify-center text-2xl group-hover:bg-[#D8AE63]/20 transition">
              ✉️
            </div>

            <div className="min-w-0">
              <p className="text-xs uppercase tracking-widest text-[#D8AE63] mb-1">
                Email Address
              </p>
              <p className="text-sm sm:text-base break-all text-gray-200 group-hover:text-[#D8AE63] transition">
                alishaijaz7790@gmail.com
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="flex items-center gap-4 p-5 rounded-2xl border border-[#D8AE63]/25 bg-[#183528] hover:border-[#D8AE63] hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#D8AE63]/10 flex items-center justify-center text-2xl">
              📍
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-[#D8AE63] mb-1">
                Location
              </p>
              <p className="text-sm sm:text-base text-gray-200">
                Bangla Gogera
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
