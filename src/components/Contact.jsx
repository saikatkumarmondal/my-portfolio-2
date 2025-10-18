import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 px-6 bg-gray-800 text-center">
      <h3 className="text-2xl font-bold mb-4 text-blue-400">Contact Me</h3>
      <p className="text-gray-300 mb-6">
        Let's work together! Feel free to reach out.
      </p>
      <a
        href="mailto:mondalsaikatkumar@gmail.com"
        className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600"
      >
        Say Hello 👋
      </a>
    </section>
  );
}
