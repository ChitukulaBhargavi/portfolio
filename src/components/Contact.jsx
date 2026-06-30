import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-slate-900 py-24 text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-20">
          <p className="uppercase tracking-[5px] text-cyan-400 font-semibold">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-4">
            Let's <span className="text-cyan-400">Connect</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            Have a project in mind or want to collaborate? Feel free to contact
            me. I'm always open to discussing new opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div className="space-y-6">

            <div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6 hover:border-cyan-400 transition">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-xl bg-cyan-500 flex items-center justify-center text-2xl">
                  <FaEnvelope />
                </div>

                <div>
                  <h3 className="font-semibold text-xl">Email</h3>
                  <p className="text-gray-400">
                    bhargavibhagi966@gmail.com
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6 hover:border-cyan-400 transition">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-xl bg-cyan-500 flex items-center justify-center text-2xl">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h3 className="font-semibold text-xl">Phone</h3>
                  <p className="text-gray-400">
                    +91 9550965607
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/70 backdrop-blur-lg border border-slate-700 rounded-3xl p-6 hover:border-cyan-400 transition">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-xl bg-cyan-500 flex items-center justify-center text-2xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h3 className="font-semibold text-xl">Location</h3>
                  <p className="text-gray-400">
                    Hyderabad, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-5 pt-6">

              <a
                href="https://github.com/ChitukulaBhargavi"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/chitukulabhargavi"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-cyan-500 transition"
              >
                <FaInstagram />
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-700 rounded-3xl p-8">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none resize-none focus:border-cyan-400"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition"
              >
                <FaPaperPlane />
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;