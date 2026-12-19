
const education = [
  {
    degree: "Bachelor of Science (Honours)",
    field: "BS Zoology",
    institute: "Government College University Faisalabad",
    duration: "2021 – 2025",
    result: "CGPA: 3.38",
    icon: "🎓",
  },
  {
    degree: "Higher Secondary School Certificate",
    field: "FSc Pre-Medical",
    institute: "Punjab College Okara",
    duration: "10 December 2019 – 10 December 2021",
    result: "Marks: 531 / 1100",
    icon: "📚",
  },
  {
    degree: "Secondary School Certificate",
    field: "Matriculation",
    institute: "DPS Gogera",
    duration: "7 December 2017 – 2019",
    result: "Marks: 688 / 1100",
    icon: "🏫",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="bg-[#10251B] text-[#F7F5EF] px-5 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-20 md:py-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D8AE63] mb-4">
          Academic Background
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          My <span className="text-[#D8AE63]">Education</span>
        </h2>

        <div className="w-16 h-1 bg-[#D8AE63] rounded-full mt-5 mb-10" />

        {/* Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">

          {education.map((item, index) => (
            <div
              key={item.field}
              className={`group rounded-2xl border border-[#D8AE63]/25 bg-[#183528] p-6 sm:p-8 hover:border-[#D8AE63] hover:-translate-y-1 transition-all duration-300 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5">

                {/* Icon */}
                <div className="w-14 h-14 shrink-0 flex items-center justify-center rounded-xl bg-[#D8AE63]/10 text-3xl">
                  {item.icon}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">

                  <p className="text-xs uppercase tracking-widest text-[#D8AE63] mb-2">
                    {item.duration}
                  </p>

                  <h3 className="text-xl sm:text-2xl font-semibold leading-snug">
                    {item.degree}
                  </h3>

                  <h4 className="text-lg text-[#D8AE63] mt-2">
                    {item.field}
                  </h4>

                  <p className="text-sm sm:text-base text-gray-300 mt-3 leading-7">
                    {item.institute}
                  </p>

                  <div className="inline-flex mt-5 px-4 py-2 rounded-full border border-[#D8AE63]/30 text-sm text-[#F7F5EF]">
                    {item.result}
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
