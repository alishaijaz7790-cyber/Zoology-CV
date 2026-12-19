
export default function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen min-h-[100svh] flex items-center overflow-hidden bg-[#10251B]"
    >
      {/* Nature Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/zoo1.jpg')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#10251B]/70" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#10251B]/95 via-[#10251B]/75 to-[#10251B]/40" />

      {/* Home Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-28 sm:py-32 md:py-36">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-8">

          {/* Left Side - Introduction */}
          <div className="max-w-3xl text-center lg:text-left">

            <p className="text-[#D8AE63] uppercase tracking-[0.2em] sm:tracking-[0.3em] text-xs sm:text-sm mb-5 sm:mb-6">
              Zoology | Science | Nature
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-semibold leading-tight">
              Alisha <span className="text-[#D8AE63]">Ijaz</span>
            </h1>

            <h2 className="mt-4 sm:mt-5 text-xl sm:text-2xl md:text-3xl font-light leading-snug">
              Zoologist & Science Educator
            </h2>

            <p className="mt-5 sm:mt-7 max-w-2xl mx-auto lg:mx-0 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-gray-200">
              Passionate about biological sciences, teaching and exploring
              the fascinating world of nature. Bringing knowledge,
              creativity and technology together.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start flex-wrap gap-4 mt-8 sm:mt-10">

              <a
                href="#about"
                className="w-full sm:w-auto text-center px-7 sm:px-8 py-3.5 sm:py-4 bg-[#D8AE63] text-[#10251B] text-sm sm:text-base font-semibold rounded-full hover:bg-white transition duration-300"
              >
                Explore More
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto text-center px-7 sm:px-8 py-3.5 sm:py-4 border border-[#D8AE63] text-white text-sm sm:text-base rounded-full hover:bg-[#D8AE63] hover:text-[#10251B] transition duration-300"
              >
                Contact Me
              </a>

            </div>
          </div>

          {/* Right Side - Profile Picture */}
          <div className="flex flex-col justify-center items-center">

            {/* Profile Circle */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[350px] lg:h-[350px] xl:w-[410px] xl:h-[410px] shrink-0">

              {/* Outer Gold Ring */}
              <div className="absolute inset-0 rounded-full border-[3px] border-[#D8AE63] shadow-[0_0_35px_rgba(216,174,99,0.25)]" />

              {/* Inner Gold Ring */}
              <div className="absolute inset-3 rounded-full border border-[#D8AE63]/50" />

              {/* Profile Image */}
              <div className="absolute inset-5 rounded-full overflow-hidden border-2 border-[#D8AE63]/70 bg-[#183528]">

                <img
                  src="/zoo2.jpg"
                  alt="Alisha Ijaz - Zoologist and Science Educator"
                  className="w-full h-full object-cover object-center"
                />

              </div>

            </div>

            {/* Floating Labels */}
            <div className="w-full max-w-[410px] mt-7 flex flex-wrap justify-center gap-3">

              <div className="bg-[#10251B]/95 border border-[#D8AE63]/60 text-[#F7F5EF] px-4 py-2.5 rounded-full text-xs sm:text-sm shadow-lg whitespace-nowrap">
                🧬 Zoology
              </div>

              <div className="bg-[#10251B]/95 border border-[#D8AE63]/60 text-[#F7F5EF] px-4 py-2.5 rounded-full text-xs sm:text-sm shadow-lg whitespace-nowrap">
                📚 Teaching
              </div>

              <div className="bg-[#10251B]/95 border border-[#D8AE63]/60 text-[#F7F5EF] px-4 py-2.5 rounded-full text-xs sm:text-sm shadow-lg whitespace-nowrap">
                💻 Web Development
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-5 sm:bottom-8 left-1/2 -translate-x-1/2 text-[#D8AE63] text-[10px] sm:text-xs tracking-[0.2em] whitespace-nowrap"
      >
        SCROLL TO EXPLORE ↓
      </a>

    </section>
  );
}
