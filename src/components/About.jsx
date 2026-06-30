import {
  FaCode,
  FaGraduationCap,
  FaLightbulb,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

function About() {
  return (
    <section id="about" className="bg-slate-900 py-24 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-cyan-400 font-semibold">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Passionate About
            <span className="text-cyan-400"> Building Modern Web Apps</span>
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto mt-6 leading-8">
            I enjoy turning ideas into responsive, interactive and
            user-friendly websites using React.js, JavaScript and Tailwind CSS.
            I love learning new technologies and continuously improving my
            development skills.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left */}
          <div>

            <div className="grid sm:grid-cols-2 gap-6">

              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition duration-300">
                <FaCode className="text-4xl text-cyan-400 mb-5" />
                <h3 className="text-xl font-semibold mb-3">
                  Frontend Development
                </h3>
                <p className="text-gray-400 leading-7">
                  Building responsive websites with React.js, JavaScript and
                  Tailwind CSS.
                </p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition duration-300">
                <FaGraduationCap className="text-4xl text-cyan-400 mb-5" />
                <h3 className="text-xl font-semibold mb-3">
                  Education
                </h3>
                <p className="text-gray-400 leading-7">
                  B.Tech Graduate with a strong interest in modern web
                  technologies.
                </p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition duration-300">
                <FaLightbulb className="text-4xl text-cyan-400 mb-5" />
                <h3 className="text-xl font-semibold mb-3">
                  Problem Solving
                </h3>
                <p className="text-gray-400 leading-7">
                  I enjoy solving coding challenges and creating clean,
                  maintainable solutions.
                </p>
              </div>

              <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition duration-300">
                <FaMapMarkerAlt className="text-4xl text-cyan-400 mb-5" />
                <h3 className="text-xl font-semibold mb-3">
                  Location
                </h3>
                <p className="text-gray-400 leading-7">
                  Hyderabad, India. Available for remote and onsite
                  opportunities.
                </p>
              </div>

            </div>

          </div>

          {/* Right */}
          <div className="flex flex-col justify-center">

            <h3 className="text-3xl font-bold mb-6">
              Why Hire Me?
            </h3>

            <p className="text-gray-400 leading-8 mb-8">
              I focus on creating websites that are fast, responsive and easy
              to use. I write clean code, enjoy learning new technologies and
              always aim to deliver high-quality user experiences.
            </p>

            <div className="grid grid-cols-3 gap-5 mb-10">

              <div className="bg-slate-800 rounded-xl p-5 text-center">
                <h2 className="text-3xl font-bold text-cyan-400">3</h2>
                <p className="text-gray-400 mt-2">Projects</p>
              </div>

              <div className="bg-slate-800 rounded-xl p-5 text-center">
                <h2 className="text-3xl font-bold text-cyan-400">10+</h2>
                <p className="text-gray-400 mt-2">Technologies</p>
              </div>

              <div className="bg-slate-800 rounded-xl p-5 text-center">
                <h2 className="text-3xl font-bold text-cyan-400">100%</h2>
                <p className="text-gray-400 mt-2">Dedication</p>
              </div>

            </div>

            <div className="space-y-4 mb-10">

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400">Name</span>
                <span>Bhargavi</span>
              </div>

              <div className="flex justify-between border-b border-slate-700 pb-3">
                <span className="text-gray-400">Email</span>
                <span>bhargavibhagi966@gmail.com</span>
              </div>

            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-full font-semibold transition duration-300 w-fit"
            >
              Let's Talk
              <FaArrowRight />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;