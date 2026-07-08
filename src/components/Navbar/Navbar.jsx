import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Services",
    "Projects",
    "Team",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-sm bg-black/30 border-b border-white/10">

      <div className="max-w-[1400px] mx-auto px-6 md:px-8 lg:px-10 xl:px-12 h-20 flex items-center justify-between">

        <a href="#" className="inline-flex items-center h-20 text-3xl font-bold text-white">
          PENT<span className="text-cyan-400">26</span>
        </a>

        <ul className="hidden md:flex gap-10 text-white items-center h-20">
          <li><a href="#" className="h-20 flex items-center hover:text-cyan-400 transition duration-300">Home</a></li>
          <li><a href="#about" className="h-20 flex items-center hover:text-cyan-400 transition duration-300">About</a></li>
          <li><a href="#services" className="h-20 flex items-center hover:text-cyan-400 transition duration-300">Services</a></li>
          <li><a href="#projects" className="h-20 flex items-center hover:text-cyan-400 transition duration-300">Projects</a></li>
          <li><a href="#team" className="h-20 flex items-center hover:text-cyan-400 transition duration-300">Team</a></li>
          <li><a href="#contact" className="h-20 flex items-center hover:text-cyan-400 transition duration-300">Contact</a></li>
        </ul>

        <a href="tel:+917736636608" className="hidden md:inline-flex items-center h-12 btn-primary hover:scale-105 transition">
          Let's Talk
        </a>

        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#050816] border-t border-white/10">

          <a href="#" className="block py-4 text-center text-white hover:bg-cyan-500 transition">Home</a>
          <a href="#about" className="block py-4 text-center text-white hover:bg-cyan-500 transition">About</a>
          <a href="#services" className="block py-4 text-center text-white hover:bg-cyan-500 transition">Services</a>
          <a href="#projects" className="block py-4 text-center text-white hover:bg-cyan-500 transition">Projects</a>
          <a href="#team" className="block py-4 text-center text-white hover:bg-cyan-500 transition">Team</a>
          <a href="#contact" className="block py-4 text-center text-white hover:bg-cyan-500 transition">Contact</a>
          <a href="tel:+917736636608" className="block py-4 text-center text-white hover:bg-cyan-500 transition">Let's Talk</a>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
