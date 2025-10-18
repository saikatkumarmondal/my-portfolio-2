import React from "react";

export default function Project() {
  const projects = [
    {
      name: "Sifa App (Real client Job)",
      desc: "A full-stack Vite-React app for elevators, escalators, and spare parts with role-based admin and backend management.",
    },
    {
      name: "Zap Shift Client",
      desc: "A full-stack parcel management platform with role-based access, real-time tracking, OTP-secure delivery, and automated pricing.",
    },
    {
      name: "Spring Boot Blog App(Backend)",
      desc: "RESTful API using Java Spring Boot and Hibernate.",
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 px-6 w-full mx-auto bg-gray-900 text-white"
    >
      <h3 className="text-2xl font-bold mb-6 text-center text-blue-400">
        Projects
      </h3>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-gray-800 p-6 rounded-xl hover:shadow-xl transition"
          >
            <h4 className="text-lg font-semibold mb-2">{p.name}</h4>
            <p className="text-gray-400 text-sm">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
