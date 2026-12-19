
const skillGroups = [
  {
    title: "Scientific Knowledge",
    icon: "🧬",
    skills: [
      "Zoology",
      "Biological Sciences",
      "Scientific Research",
      "Research & Analytical Skills",
    ],
  },
  {
    title: "Critical Thinking",
    icon: "💡",
    skills: [
      "Problem-Solving Skills",
      "Creative Thinking",
      "Critical Thinking",
    ],
  },
  {
    title: "Teaching & Education",
    icon: "📚",
    skills: [
      "Teaching & Instructional Skills",
      "Student Guidance & Mentoring",
      "Lesson Planning",
    ],
  },
  {
    title: "Communication",
    icon: "💬",
    skills: [
      "Effective Communication",
      "Presentation Skills",
      "Interpersonal Skills",
    ],
  },
  {
    title: "Frontend Development",
    icon: "💻",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#10251B] text-[#F7F5EF] px-5 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-20 md:py-24"
    >
      {/* Background Decoration */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#D8AE63]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Heading */}
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D8AE63] mb-4">
          My Professional Strengths
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Skills & <span className="text-[#D8AE63]">Expertise</span>
        </h2>

        <div className="w-16 h-1 bg-[#D8AE63] rounded-full mt-5 mb-10 sm:mb-12" />

        {/* Skills Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className={`group relative overflow-hidden rounded-2xl border border-[#D8AE63]/25 bg-[#183528] p-6 sm:p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D8AE63] hover:shadow-xl hover:shadow-black/20 ${
                index === 4 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Decorative Icon */}
              <div className="absolute -top-5 -right-3 text-7xl opacity-[0.06] transition-all duration-500 group-hover:opacity-15 group-hover:scale-110">
                {group.icon}
              </div>

              {/* Main Icon */}
              <div className="relative w-14 h-14 rounded-xl border border-[#D8AE63]/25 bg-[#D8AE63]/10 flex items-center justify-center text-3xl mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#D8AE63]/20">
                {group.icon}
              </div>

              {/* Category */}
              <h3 className="relative text-xl font-semibold text-[#D8AE63] mb-5">
                {group.title}
              </h3>

              {/* Individual Skills */}
              <div className="relative flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 rounded-full border border-[#D8AE63]/20 bg-[#10251B]/60 text-xs sm:text-sm text-gray-200 transition-all duration-300 hover:bg-[#D8AE63] hover:text-[#10251B] hover:border-[#D8AE63] cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Hover Accent */}
              <div className="mt-7 h-[2px] w-10 rounded-full bg-[#D8AE63]/50 transition-all duration-500 group-hover:w-20 group-hover:bg-[#D8AE63]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
