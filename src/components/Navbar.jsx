import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Debounce search simulation
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      // In a real app, hit the API here
      // console.log("Searching for:", searchTerm)
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass' : 'bg-transparent text-blackAccent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tighter uppercase font-sans flex items-center gap-2">
              <div className="w-8 h-8 bg-blackAccent rounded-full flex items-center justify-center">
                <span className="text-white text-sm">B</span>
              </div>
              <span className="hidden sm:block">BuyHut</span>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8 relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-ash/50 border border-transparent focus:border-blackAccent focus:bg-white rounded-full py-2 px-6 pl-12 outline-none transition-all duration-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-2.5 text-darkAsh w-5 h-5" />
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium tracking-wide uppercase hover:text-darkAsh transition-colors">Men</Link>
            <Link to="/" className="text-sm font-medium tracking-wide uppercase hover:text-darkAsh transition-colors">Women</Link>
            <Link to="/login" className="hover:text-darkAsh transition-colors">
              <User className="w-6 h-6" />
            </Link>
            <Link to="/cart" className="relative hover:text-darkAsh transition-colors group">
              <ShoppingCart className="w-6 h-6 transform group-active:scale-95 transition-transform" />
              <span className="absolute -top-2 -right-2 bg-blackAccent text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                3
              </span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative hover:text-darkAsh transition-colors">
              <ShoppingCart className="w-6 h-6" />
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-blackAccent">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Expanding */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-ash absolute w-full left-0 p-4 shadow-lg"
        >
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-ash/50 border border-transparent focus:border-blackAccent rounded-full py-2 px-4 pl-10 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 text-darkAsh w-5 h-5" />
          </div>
          <div className="flex flex-col space-y-4">
            <Link to="/" className="text-sm font-medium tracking-wide uppercase hover:text-darkAsh transition-colors">Men</Link>
            <Link to="/" className="text-sm font-medium tracking-wide uppercase hover:text-darkAsh transition-colors">Women</Link>
            <Link to="/login" className="text-sm font-medium tracking-wide uppercase hover:text-darkAsh transition-colors">Login / Profile</Link>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
