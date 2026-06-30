import profile from "../assets/profile.png";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaDownload,
  FaEnvelope,
} from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center pt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT SIDE */}
          <div>

            {/* Badge */}
           
            {/* Greeting */}
            <p className="text-cyan-400 uppercase tracking-[3px] text-sm md:text-base font-medium">
              Hello, I'm
            </p>

            {/* Name */}
            <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              Bhargavi
            </h1>

            {/* Gradient Title */}
            <h2 className="text-3xl md:text-4xl font-bold mt-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Frontend Developer
            </h2>

            {/* Typing */}
            <div className="mt-6 text-xl md:text-2xl font-semibold text-cyan-400">
              <TypeAnimation
                sequence={[
                  "React Developer",
                  2000,
                  "Frontend Developer",
                  2000,
                  "JavaScript Developer",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </div>

            {/* Description */}
            <p className="mt-6 text-gray-400 leading-8 text-base md:text-lg max-w-xl">
              I build responsive, modern and high-performance websites using
              React.js, JavaScript and Tailwind CSS. I enjoy creating clean,
              user-friendly interfaces with smooth animations.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5 mt-10">

             <a
  href="Bhargavi_Resume_07 (7).pdf"
  download
  className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-all duration-300 hover:scale-105 shadow-lg shadow-cyan-500/30"
>
  <FaDownload />
  Download Resume
</a>

              <a
                href="#contact"
                className="flex items-center gap-2 border border-cyan-400 px-6 py-3 rounded-full font-semibold text-sm md:text-base hover:bg-cyan-500 transition-all duration-300 hover:scale-105"
              >
                <FaEnvelope />
                Contact Me
              </a>

            </div>

            {/* Social Icons */}
            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/ChitukulaBhargavi"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-cyan-500 flex items-center justify-center transition duration-300 hover:-translate-y-2"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://linkedin.com/in/ChitukulaBhargavi"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-cyan-500 flex items-center justify-center transition duration-300 hover:-translate-y-2"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-800 hover:bg-cyan-500 flex items-center justify-center transition duration-300 hover:-translate-y-2"
              >
                <FaInstagram size={20} />
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex justify-center">

            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 rounded-full bg-cyan-500 blur-[120px] opacity-30 animate-pulse"></div>

              {/* Image */}
              <img
                src={profile}
                alt="Profile"
                className="relative w-64 sm:w-72 md:w-80 lg:w-[400px] rounded-full border-4 border-cyan-400 object-cover shadow-[0_0_50px_rgba(34,211,238,0.5)] hover:scale-105 transition duration-500"
              />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;