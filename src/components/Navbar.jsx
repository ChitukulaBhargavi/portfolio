import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Skills", path: "#skills" },
    { name: "Projects", path: "#projects" },
    { name: "Contact", path: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-slate-800">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 h-20">
        
        {/* Logo */}
        <a href="#home" className="text-3xl font-extrabold tracking-wide">
          <span className="text-white">Portfolio</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.path}
                className="relative text-gray-300 hover:text-cyan-400 transition duration-300 after:absolute after:left-0 after:-bottom-2 after:h-0.5 after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Hire Me Button */}
        <a
          href="#contact"
          className="hidden md:block bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-2.5 rounded-full font-semibold transition duration-300 hover:scale-105 shadow-lg shadow-cyan-500/30"
        >
          Hire Me
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-cyan-400"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <ul className="flex flex-col items-center py-6 space-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg text-gray-300 hover:text-cyan-400 transition"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-full font-semibold transition"
            >
              Hire Me
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;