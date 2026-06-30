import { FaGithub } from "react-icons/fa";

const projects = [
  {
    num: "01",
    name: "Personal Portfolio",
    desc: "A modern portfolio website built with React.js and Tailwind CSS featuring responsive layouts, smooth animations, and an elegant user interface.",

    tech: ["React.js", "Tailwind CSS", "JavaScript"],

    github: "https://github.com/yourusername/portfolio",
  },

  {
    num: "02",
    name: "G-PAC Political Community",

    desc: "A responsive political community website developed using PHP with member management, news updates, events, contact forms, and admin features.",

    tech: ["PHP", "HTML", "CSS", "JavaScript", "MySQL"],

    github: "https://github.com/yourusername/gpac",
  },

  {
    num: "03",
    name: "MediScan AI",

    desc: "An AI-powered healthcare application with a React frontend that integrates a Deep Learning model for disease prediction.",

    tech: [
      "React.js",
      "Tailwind CSS",
      "Python",
      "Deep Learning",
    ],

    github: "https://github.com/yourusername/mediscan-ai",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-20">

          <span className="text-cyan-400 uppercase tracking-[6px] font-semibold">
            My Work
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            Featured
            <span className="text-cyan-400"> Projects</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            Some of my recent projects built while learning modern web
            development using React.js, Tailwind CSS and JavaScript.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((project) => (

            <div
              key={project.num}
              className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-8 hover:border-cyan-400 transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_20px_60px_rgba(34,211,238,0.25)]"
            >

              {/* Number */}
              <h1 className="absolute top-6 right-6 text-7xl font-black text-slate-800 group-hover:text-cyan-500/20 transition">
                {project.num}
              </h1>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-5 relative">
                {project.name}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-8 mb-8 relative">
                {project.desc}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mb-8 relative">

                {project.tech.map((tech) => (

                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 text-sm"
                  >
                    {tech}
                  </span>

                ))}

              </div>

              {/* GitHub Button */}
              <div className="relative">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex justify-center items-center gap-2 py-3 rounded-xl border border-cyan-400 hover:bg-cyan-500 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;