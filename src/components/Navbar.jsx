import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

// --- Inline SVG Icons ---
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="w-6 h-6"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const MotionLink = motion(Link);

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/project" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed w-full z-50 bg-gray-900 bg-opacity-90 backdrop-blur-md shadow-lg text-white">
      <div className="flex justify-between items-center px-6 md:px-10 py-4">
        {/* Logo */}
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-blue-400"
        >
          Saikat Mondal
        </motion.h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-base">
          {navLinks.map((link, index) => (
            <motion.li
              key={link.name}
              className="relative group"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <MotionLink
                to={link.href}
                className="relative inline-block px-2 py-1 font-medium text-gray-200 overflow-hidden transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <span className="relative z-10 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-pink-500 group-hover:to-purple-500 transition-all duration-500">
                  {link.name}
                </span>

                {/* Animated underline */}
                <motion.span
                  className="absolute left-0 bottom-0 h-[2px] bg-blue-400"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />

                {/* Sliding background highlight */}
                <motion.div
                  className="absolute inset-0 bg-blue-100 rounded-md opacity-0 pointer-events-none"
                  initial={{ x: "-100%", opacity: 0 }}
                  whileHover={{ x: 0, opacity: 0.1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </MotionLink>
            </motion.li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-200 hover:text-blue-400 focus:outline-none p-2 rounded-lg transition-colors duration-200"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: isOpen ? 0 : "-100%" }}
        transition={{ type: "tween", duration: 0.3 }}
        className="fixed top-0 left-0 h-screen w-64 bg-gray-900 bg-opacity-95 backdrop-blur-md shadow-2xl z-50 flex flex-col p-6 md:hidden overflow-y-auto"
      >
        <div className="flex justify-end pt-2 pb-6">
          <button
            onClick={toggleMenu}
            className="text-gray-200 hover:text-blue-400 focus:outline-none p-2 rounded-lg"
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        {navLinks.map((link, index) => (
          <MotionLink
            key={link.name}
            to={link.href}
            onClick={() => setIsOpen(false)}
            className="relative text-gray-200 hover:text-blue-400 font-medium px-4 py-3 mb-2 rounded-md transition-all duration-300 overflow-hidden inline-block group"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(59, 130, 246, 0.1)",
            }}
          >
            <span className="relative z-10 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:via-pink-500 group-hover:to-purple-500 transition-all duration-500">
              {link.name}
            </span>
          </MotionLink>
        ))}
      </motion.div>

      {/* Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-45 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </nav>
  );
}
