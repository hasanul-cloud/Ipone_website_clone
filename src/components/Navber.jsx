import { useState } from "react";

function Navbar () {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black text-white fixed w-full top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-3">
        {/* Left: Apple logo */}
        <div className="flex items-center">
          <img
            src="/assets/images/apple.svg"
            alt="Apple Logo"
            width={20}
            height={20}
            className="cursor-pointer"
          />
        </div>

        {/* Center: Navigation Links (Desktop) */}
        <nav className="hidden md:flex">
          <ul className="flex space-x-8 text-sm text-gray-400 font-medium">
            <li className="hover:text-white cursor-pointer">Store</li>
            <li className="hover:text-white cursor-pointer">Mac</li>
            <li className="hover:text-white cursor-pointer">iPhone</li>
            <li className="hover:text-white cursor-pointer">Support</li>
          </ul>
        </nav>

        {/* Right: Icons */}
        <div className="hidden md:flex items-center gap-4">
          <img
            src="/assets/images/search.svg"
            alt="Search"
            width={18}
            height={18}
            className="cursor-pointer"
          />
          <img
            src="/assets/images/bag.svg"
            alt="Bag"
            width={18}
            height={18}
            className="cursor-pointer"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <nav className="md:hidden bg-gray-800 border-t border-gray-700">
          <ul className="flex flex-col items-center py-4 space-y-4 text-sm font-medium">
            <li className="hover:text-gray-300 cursor-pointer">Store</li>
            <li className="hover:text-gray-300 cursor-pointer">Mac</li>
            <li className="hover:text-gray-300 cursor-pointer">iPhone</li>
            <li className="hover:text-gray-300 cursor-pointer">Support</li>
            <div className="flex gap-4 pt-2">
              <img
                src="/assets/images/search.svg"
                alt="Search"
                width={18}
                height={18}
                className="cursor-pointer"
              />
              <img
                src="/assets/images/bag.svg"
                alt="Bag"
                width={18}
                height={18}
                className="cursor-pointer"
              />
            </div>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
