import React from "react";
import profile from "../assets/Saikat.jpg"; // black placeholder image

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left px-6 py-20 bg-gray-900">
      <img
        src={profile}
        alt="profile"
        className="w-40 h-40 rounded-full border-4 border-blue-500 mb-6 md:mb-0 md:mr-10 object-cover"
      />
      <div>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          Hi, I'm <span className="text-blue-400">Saikat Kumar Mondal</span>
        </h2>
        <p className="text-lg text-gray-300 mb-4">
          Full Stack Developer | MERN & Java Spring Boot Specialist
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <a
            href="#"
            target="_blank"
            className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600"
          >
            LinkedIn
          </a>
          <a
            href="#"
            target="_blank"
            className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
