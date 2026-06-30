import { FaReact, FaHtml5, FaCss3Alt, FaJava } from "react-icons/fa";
import { SiJavascript, SiTailwindcss } from "react-icons/si";

const skills = [
  {
    icon: <FaReact />,
    name: "React.js",
    level: "90%",
    color: "text-cyan-400",
  },
  {
    icon: <SiJavascript />,
    name: "JavaScript",
    level: "85%",
    color: "text-yellow-400",
  },
  {
    icon: <FaHtml5 />,
    name: "HTML5",
    level: "95%",
    color: "text-orange-500",
  },
  {
    icon: <FaCss3Alt />,
    name: "CSS3",
    level: "90%",
    color: "text-blue-500",
  },
  {
    icon: <SiTailwindcss />,
    name: "Tailwind CSS",
    level: "90%",
    color: "text-sky-400",
  },
  {
    icon: <FaJava />,
    name: "Java",
    level: "75%",
    color: "text-red-500",
  },
];

function Skills() {
  return (
    <section id="skills" className="bg-slate-950 py-24 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-cyan-400 font-semibold">
            My Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Technologies I
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Work With
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            These are the technologies I use to build responsive,
            modern and user-friendly web applications.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center hover:border-cyan-400 hover:-translate-y-3 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500"
            >
              <div
                className={`text-6xl ${skill.color} flex justify-center mb-5 group-hover:scale-110 transition duration-300`}
              >
                {skill.icon}
              </div>

              <h3 className="text-lg font-semibold">
                {skill.name}
              </h3>

              <p className="text-cyan-400 mt-2">
                {skill.level}
              </p>
            </div>
          ))}

        </div>

        {/* Progress Bars */}
        <div className="mt-20 max-w-4xl mx-auto space-y-8">

          {skills.map((skill) => (
            <div key={skill.name}>

              <div className="flex justify-between mb-3">
                <h4 className="font-semibold">
                  {skill.name}
                </h4>

                <span className="text-cyan-400">
                  {skill.level}
                </span>
              </div>

              <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">

                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                  style={{
                    width: skill.level,
                  }}
                ></div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;