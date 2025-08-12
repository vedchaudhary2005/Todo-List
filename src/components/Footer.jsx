import React from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-4 mt-8 text-center">
      <div className="flex justify-center gap-6 mb-2">
        <a href="https://github.com/vedchaudhary2005" target="_blank" rel="noreferrer" className="hover:text-gray-400 text-xl">
          <FaGithub />
        </a>
        <a href="https://instagram.com/yourusername" target="_blank" rel="noreferrer" className="hover:text-pink-400 text-xl">
          <FaInstagram />
        </a>
        <a href="https://www.linkedin.com/in/ved-chaudhary-179343352/" target="_blank" rel="noreferrer" className="hover:text-blue-400 text-xl">
          <FaLinkedin />
        </a>
      </div>
      <p className="text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Todo App | All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;
