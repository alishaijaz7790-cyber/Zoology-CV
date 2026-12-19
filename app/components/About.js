
const highlights = [
  {
    icon: "🔬",
    title: "Zoology",
    description: "Biological sciences, wildlife and biodiversity.",
  },
  {
    icon: "📚",
    title: "Teaching",
    description: "Sharing knowledge and inspiring students.",
  },
  {
    icon: "💻",
    title: "Web Development",
    description: "Building modern and responsive websites.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#10251B] text-[#F7F5EF] px-5 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto">

        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D8AE63] mb-4">
          Get to Know Me
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          About <span className="text-[#D8AE63]">Me</span>
        </h2>

        <div className="w-16 h-1 bg-[#D8AE63] rounded-full mt-5 mb-10" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* About Text */}
          <div>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 leading-7 sm:leading-8">
              I am Alisha Ijaz, a BS Zoology graduate, educator, and
              frontend developer. With a passion for biological sciences,
              wildlife, and the natural world, I enjoy exploring the
              diversity of life and sharing scientific knowledge through
              teaching. I also love creating modern digital experiences
              through web development and continuously expanding my skills.
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`p-5 sm:p-6 rounded-2xl border border-[#D8AE63]/25 bg-[#183528] hover:border-[#D8AE63] hover:-translate-y-1 transition duration-300 ${
                  index === 2 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="text-3xl mb-4">
                  {item.icon}
                </div>

                <h3 className="text-lg font-semibold text-[#D8AE63] mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-300 leading-6">
                  {item.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
