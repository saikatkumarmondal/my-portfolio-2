import React from "react";

export default function Skills() {
  const skills = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "React Native",
    "Java",
    "Spring Boot",
    "Hibernate",
    "REST APIs",
  ];

  return (
    <section id="skills" className="py-16 px-6 bg-gray-800">
      <h3 className="text-2xl font-bold mb-6 text-center text-blue-400">
        Skills
      </h3>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-500 hover:text-white transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
