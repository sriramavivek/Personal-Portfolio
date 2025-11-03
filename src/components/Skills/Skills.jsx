import React from "react";
import { SkillsInfo } from "../../constants";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">SKILLS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Here are some of my skills on which I have been working on for the
          past 2 years
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {SkillsInfo.map((skillCategory, index) => (
          <div
            key={index}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl p-8 hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              {skillCategory.title}
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {skillCategory.skills.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 mb-3 flex items-center justify-center bg-white rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <span className="text-gray-300 text-sm font-medium">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;