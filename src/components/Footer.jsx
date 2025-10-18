// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo / Branding */}
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold">Saikat Kumar Mondal</h1>
          <p className="text-gray-400">Designed & Built by Saikat</p>
        </div>

        {/* Links */}
        <div className="flex flex-col sm:flex-row gap-6 text-center md:text-left">
          <a href="#" className="hover:text-blue-500 transition-colors">
            Home
          </a>
          <a href="#" className="hover:text-blue-500 transition-colors">
            Portfolio
          </a>
          <a href="#" className="hover:text-blue-500 transition-colors">
            About
          </a>
          <a href="#" className="hover:text-blue-500 transition-colors">
            Contact
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="#" className="hover:text-blue-500 transition-colors">
            LinkedIn
          </a>
          <a href="#" className="hover:text-blue-500 transition-colors">
            GitHub
          </a>
          <a href="#" className="hover:text-blue-500 transition-colors">
            Twitter
          </a>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        &copy; {year} Saikat Kumar Mondal. All rights reserved.
      </div>
    </footer>
  );
}
