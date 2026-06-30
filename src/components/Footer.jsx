import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-black border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-10">

          {/* Logo */}
          <div>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Bhargavi
            </h2>

            <p className="mt-4 text-slate-400 leading-7">
              Passionate Frontend Developer specializing in React.js,
              JavaScript and Tailwind CSS. I enjoy building modern,
              responsive and user-friendly web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-slate-400 hover:text-cyan-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="text-slate-400 hover:text-cyan-400 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="text-slate-400 hover:text-cyan-400 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="text-slate-400 hover:text-cyan-400 transition">
                  Projects
                </a>
              </li>

              <li>
                <a href="#contact" className="text-slate-400 hover:text-cyan-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-5">
              Connect With Me
            </h3>

            <p className="text-slate-400 mb-5">
              Let's build something amazing together.
            </p>

            <div className="flex gap-4">

              <a
                href="https://github.com/ChitukulaBhargavi"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-cyan-500 flex items-center justify-center transition duration-300 hover:scale-110"
              >
                <FaGithub className="text-xl text-white" />
              </a>

              <a
                href="https://linkedin.com/in/ChitukulaBhargavi"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition duration-300 hover:scale-110"
              >
                <FaLinkedin className="text-xl text-white" />
              </a>

              <a
                href="bhargavibhagi966@gmail.com"
                className="w-12 h-12 rounded-full bg-slate-800 hover:bg-red-500 flex items-center justify-center transition duration-300 hover:scale-110"
              >
                <FaEnvelope className="text-xl text-white" />
              </a>

            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-10"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-slate-500 text-center">
            © {year} <span className="text-cyan-400 font-semibold">Bhargavi</span>.
            All Rights Reserved.
          </p>

          <a
            href="#home"
            className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center hover:scale-110 transition duration-300 shadow-lg shadow-cyan-500/30"
          >
            <FaArrowUp className="text-white text-lg" />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;