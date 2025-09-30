import Sidebar from "../components/reuseables/ScrollBar";
import Header from "../components/reuseables/Header";
import logo from "/images/logo.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FacebookIcon, XIcon, InstagramIcon, LinkedinIcon, MoreVerticalIcon } from "lucide-react";

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full min-h-screen bg-cover bg-center bg-[url('/images/bgImg.png')] bg-mobile flex flex-col lg:flex-row">
      {/* Left Section - Logo, Hero Content, Search, and Social Icons */}
      <div className="w-full lg:w-1/2 text-white p-4 sm:p-6 lg:p-7 flex flex-col">
        <nav className="flex items-center justify-between sm:justify-start">
          <div className="flex items-center sm:ml-6">
            <img src={logo} alt="FlavourFiesta Logo" className="w-12 h-12 sm:w-16 sm:h-16" />
            <h1 className="ml-2 text-xl sm:text-2xl font-bold font-serif hidden sm:block">
              Flavour Fiesta
            </h1>
          </div>
          {/* Mobile Menu Toggle */}
          <button
            className="sm:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <MoreVerticalIcon className="w-6 h-6" />
          </button>
        </nav>

        <div className="mt-4 sm:mt-6 lg:ml-11 lg:pt-5 text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif">
            FlavourFiesta – Taste the Magic!
          </h1>
          <p className="pt-2 text-lg sm:text-xl lg:text-2xl">
            Curated recipes, rich flavors, endless inspiration.
          </p>
        </div>

        <div className="mt-6 sm:mt-8 lg:ml-11 lg:pt-10 text-center lg:text-left">
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold font-serif">
            Discover, Cook, & Savor the Flavors You Love!
          </h1>
          <p className="mt-2 text-sm sm:text-base lg:text-lg">
            Explore thousands of recipes tailored to your taste buds.
          </p>
          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2">
            <input
              type="text"
              placeholder="Search recipes..."
              className="px-3 py-2 w-full sm:w-64 lg:w-72 border border-gray-300
               rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 text-gray-800 text-sm sm:text-base"
            />
            <button className="px-4 py-2 sm:px-5 sm:py-3 bg-yellow-500 text-white font-semibold rounded-xl shadow-md hover:bg-yellow-600 transition w-full sm:w-auto mt-2 sm:mt-0">
              Search
            </button>
          </div>

          <div className="flex pt-6 sm:pt-8 lg:pt-11 justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-12">
            <a href="https://www.facebook.com/" className="hover:scale-110 transition-transform">
              <FacebookIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a href="https://x.com/" className="hover:scale-110 transition-transform">
              <XIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a href="https://www.instagram.com/" className="hover:scale-110 transition-transform">
              <InstagramIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a href="https://www.linkedin.com/" className="hover:scale-110 transition-transform">
              <LinkedinIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Right Section - Navigation */}
      <div className="w-full lg:w-1/2 pt-4 sm:pt-6 lg:pt-7 bg-white/90 lg:bg-transparent flex flex-col items-center lg:items-end">
        <header className="w-full">
          {/* Desktop/Tablet Navigation */}
          <ul className="hidden sm:flex flex-wrap gap-4 sm:gap-6 lg:gap-8 justify-center lg:justify-end text-black text-base sm:text-lg lg:text-xl font-serif font-bold pr-4 sm:pr-6 lg:pr-12">
            <li>
              <Link to="/" className="hover:text-yellow-600 transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-yellow-600 transition-colors">About-us</Link>
            </li>
            <li className="flex gap-1">
              <Link to="/Login" className="hover:text-yellow-600 transition-colors">Login</Link>
              <span>/</span>
              <Link to="/register" className="hover:text-yellow-600 transition-colors">Register</Link>
            </li>
          </ul>
          {/* Mobile Navigation (when menu is open) */}
          {isMenuOpen && (
            <ul className="sm:hidden flex flex-col gap-4 mt-4 text-black text-base font-serif font-bold text-center">
              <li>
                <Link to="/" className="hover:text-yellow-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-yellow-600 transition-colors" onClick={() => setIsMenuOpen(false)}>About-us</Link>
              </li>
              <li>
                <Link to="/Login" className="hover:text-yellow-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Login</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-yellow-600 transition-colors" onClick={() => setIsMenuOpen(false)}>Register</Link>
              </li>
            </ul>
          )}
        </header>
      </div>
    </div>
  );
};

export default HomePage;