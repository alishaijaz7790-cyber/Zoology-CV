
const projects = [
  {
    title: "Dar-e-Arqam School",
    category: "Education Website",
    description:
      "A modern educational website with a clean, responsive and user-friendly design.",
    link: "https://darearqam-eight.vercel.app/",
  },
  {
    title: "QuizForge",
    category: "Quiz Platform",
    description:
      "An interactive quiz platform designed to make learning engaging and enjoyable.",
    link: "https://quizforge-web.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-emerald-500 uppercase tracking-widest mb-3">
          My Work
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Featured Projects
        </h2>

        <p className="opacity-70 mb-10">
          Some of my web development projects.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="border border-emerald-500/30 rounded-2xl p-8 hover:border-[#d6b875] hover:-translate-y-2 transition duration-300"
            >
              <p className="text-emerald-500 text-sm mb-3">
                {project.category}
              </p>

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="opacity-70 leading-relaxed mb-7">
                {project.description}
              </p>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c5a76b] font-semibold hover:text-emerald-500"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
