
const interests = [
  {
    title: "Teaching & Learning",
    description:
      "Sharing knowledge, inspiring students and creating meaningful learning experiences.",
    icon: "📚",
    featured: true,
  },
  {
    title: "Scientific Research",
    description:
      "Exploring scientific questions, discovering new knowledge and understanding the world through research.",
    icon: "🔬",
  },
  {
    title: "Wildlife Conservation",
    description:
      "Supporting the protection of wildlife and promoting the preservation of natural habitats.",
    icon: "🦋",
  },
  {
    title: "Biodiversity Conservation",
    description:
      "Valuing Earth's diverse ecosystems and contributing to the protection of living species.",
    icon: "🌿",
  },
];

export default function Interests() {
  return (
    <section
      id="interests"
      className="relative overflow-hidden bg-[#10251B] text-[#F7F5EF] px-5 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="absolute top-10 right-0 w-64 h-64 bg-[#D8AE63]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D8AE63] mb-4">
          What Inspires Me
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Interests & <span className="text-[#D8AE63]">Passions</span>
        </h2>

        <div className="w-16 h-1 bg-[#D8AE63] rounded-full mt-5 mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-7">
          {interests.map((item, index) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl border p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/20 ${
                item.featured
                  ? "border-[#D8AE63]/70 bg-gradient-to-br from-[#244634] to-[#183528]"
                  : "border-[#D8AE63]/20 bg-[#183528] hover:border-[#D8AE63]/70"
              }`}
            >
              {/* Decorative Number */}
              <span className="absolute top-5 right-6 text-5xl font-bold text-white/[0.04]">
                0{index + 1}
              </span>

              {/* Icon */}
              <div className="relative w-16 h-16 rounded-2xl bg-[#D8AE63]/10 border border-[#D8AE63]/25 flex items-center justify-center text-3xl mb-7 transition-all duration-500 group-hover:bg-[#D8AE63]/20 group-hover:scale-110 group-hover:rotate-3">
                {item.icon}
              </div>

              <h3 className="relative text-xl sm:text-2xl font-semibold text-[#D8AE63] mb-3">
                {item.title}
              </h3>

              <p className="relative text-sm sm:text-base text-gray-300 leading-7 max-w-lg">
                {item.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-7 h-[2px] w-12 bg-[#D8AE63]/50 rounded-full transition-all duration-500 group-hover:w-24 group-hover:bg-[#D8AE63]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
