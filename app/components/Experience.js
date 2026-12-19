
const experiences = [
  {
    position: "Senior Teacher",
    institution: "Dar-e-Arqam School",
    location: "Bangla Gogera",
    description:
      "Contributed to students' academic development through effective teaching, classroom guidance, and a supportive learning environment.",
    icon: "📚",
  },
  {
    position: "Lecturer",
    institution: "Government Graduate College for Women",
    location: "Bangla Gogera",
    description:
      "Engaged in academic teaching and knowledge sharing, encouraging students to develop subject understanding and critical thinking.",
    icon: "🎓",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#10251B] text-[#F7F5EF] px-5 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D8AE63] mb-4">
          Professional Journey
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          My <span className="text-[#D8AE63]">Experience</span>
        </h2>

        <div className="w-16 h-1 bg-[#D8AE63] rounded-full mt-5 mb-10" />

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

          {experiences.map((item) => (
            <div
              key={item.institution}
              className="group p-6 sm:p-8 rounded-2xl border border-[#D8AE63]/25 bg-[#183528] hover:border-[#D8AE63] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-[#D8AE63]/10 flex items-center justify-center text-3xl">
                  {item.icon}
                </div>

                <span className="text-[#D8AE63] text-xs uppercase tracking-widest">
                  Experience
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-[#D8AE63]">
                {item.position}
              </h3>

              <h4 className="text-lg font-medium mt-3">
                {item.institution}
              </h4>

              <p className="text-sm text-gray-400 mt-2">
                {item.location}
              </p>

              <p className="text-sm sm:text-base text-gray-300 leading-7 mt-5">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
