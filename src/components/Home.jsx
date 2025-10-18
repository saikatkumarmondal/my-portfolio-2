import React from "react";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Project from "./Project";
import Contact from "./Contact";

const Home = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Hero />
      <About />
      <Skills />
      <Project />
      <Contact />
    </div>
  );
};

export default Home;
