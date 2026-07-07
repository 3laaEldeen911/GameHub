import logo from '../assets/G.svg'
import { FaSearch } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom"; 

export default function NavBar() {
  return (
<nav className="w-full min-h-20 bg-gradient-to-b from-[#070F2B] to-[#070F2B]/20 py-5 px-4 sm:px-6 lg:px-12 flex items-center justify-between flex-wrap gap-4 select-none">      
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center">
          <img src={logo} alt="Logo" className="h-11 w-auto" />
        </Link>
        
        <div className="px-4 py-2.5 rounded-full flex items-center gap-3 bg-[#1c1853]/90 w-72 border border-white/5 backdrop-blur-sm">
          <FaSearch className="text-gray-400 text-sm opacity-70" />
          <input 
            type="text" 
            placeholder="Search store" 
            className="bg-transparent text-sm text-white placeholder-gray-400/70 outline-none w-full font-light" 
          />
        </div>
      </div>


      <ul className="text-gray-300 text-[16px] font-medium flex items-center gap-8 tracking-wide">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "text-white font-bold" : "text-gray-400 hover:text-white transition-colors"}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/browse" className={({ isActive }) => isActive ? "text-white font-bold" : "text-gray-400 hover:text-white transition-colors"}>Browse</NavLink>
        </li>
        <li>
          <NavLink to="/categories" className={({ isActive }) => isActive ? "text-white font-bold" : "text-gray-400 hover:text-white transition-colors"}>Categories</NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? "text-white font-bold" : "text-gray-400 hover:text-white transition-colors"}>About</NavLink>
        </li>
      </ul>

      
      <div className="flex items-center gap-4">
        <Link
          to="/login"
          className="text-white text-sm font-light px-6 py-2 rounded-full border border-white/60 hover:bg-white/10 transition-all text-center"
        >
          Log in
        </Link>
        <Link
          to="/register"
          className="bg-[#231d65] text-white text-sm font-normal px-6 py-2 rounded-full hover:bg-[#2e2685] transition-all text-center"
        >
          Register
        </Link>
      </div>

    </nav>
  );
}