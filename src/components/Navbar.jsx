import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi"; // hamburger menu icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // for mobile menu toggle

  return (
    <nav className="bg-linear-to-br from-black to-blue-500 text-white fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="text-2xl font-bold cursor-pointer">
            Saugat
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-10">
            <li className="hover:text-green-300 transition"><a href="#home">Home</a></li>
            <li className="hover:text-green-300 transition"><a href="#services">Services</a></li>
            <li className="hover:text-green-300 transition"><a href="#about">About</a></li>
            <li className="hover:text-green-300 transition"><a href="#contact">Contact</a></li>
          </ul>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
              {isOpen ? <HiX className="w-8 h-8" /> : <HiMenu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-linear-to-b from-black to-blue-500 px-4 py-4 space-y-4 text-center">
          <li className="hover:text-green-300 transition"><a href="#home">Home</a></li>
          <li className="hover:text-green-300 transition"><a href="#services">Services</a></li>
          <li className="hover:text-green-300 transition"><a href="#about">About</a></li>
          <li className="hover:text-green-300 transition"><a href="#contact">Contact</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
