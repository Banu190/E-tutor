import { useState } from "react";
import { FiBell, FiHeart, FiSearch, FiShoppingCart } from "react-icons/fi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="container mx-auto flex items-center justify-between gap-4 py-4">

        <div className="flex items-center gap-3">
          <button className="text-2xl lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>  ☰ </button>

          <h1 className="text-2xl font-bold text-[#1D2026]">E-tutor</h1>
        </div>
        <div className="hidden flex-1 items-center gap-3 lg:flex lg:max-w-xl">
          <button className="border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-600">
            Browse

          </button>
          <div className="flex flex-1 items-center gap-2 border border-gray-200 px-3 py-2">
            <FiSearch className="text-gray-500" />
            <input
              type="text"
              placeholder="What do you want learn..."
              className="w-full outline-none"
            />
          </div>
        </div>
        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-4 text-xl text-[#1D2026]">
            <FiHeart />
            <FiShoppingCart />
            <FiBell />
          </div>
          <button className="bg-orange-50 px-4 py-2 font-medium text-[#FF6636]">
            Create Account
          </button>

          <button className="bg-[#FF6636] px-4 py-2 font-medium text-white">
            Sign In
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-gray-200 p-4 lg:hidden">

          <a href="#">Home</a>
          <a href="#">Courses</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Become an Instructor</a>

          <button className="bg-orange-50 px-4 py-2 text-[#FF6636]">
            Create Account
          </button>

          <button className="bg-[#FF6636] px-4 py-2 text-white">
            Sign In
          </button>

        </div>
      )}
    </nav>
  );
}

export default Navbar;