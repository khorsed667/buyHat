import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, Search, User, Heart, X, ChevronDown, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const updateCount = () => {
      const saved = localStorage.getItem('cart');
      if (saved) {
        const items = JSON.parse(saved);
        setCartCount(items.reduce((acc, item) => acc + item.qty, 0));
      } else {
        setCartCount(0);
      }
    };
    
    updateCount();
    window.addEventListener('cartUpdated', updateCount);
    return () => window.removeEventListener('cartUpdated', updateCount);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (searchTerm.trim() !== '') {
      navigate(`/products?search=${searchTerm}`);
      setIsSearchOpen(false);
      setSearchTerm('');
    }
  };

  const menuLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/products' },
    { name: 'Special', path: '/products?sort=priceLow' },
    { name: 'New Drops', path: '/products?sort=latest' },
  ];

  const categories = [
    { name: 'Men', path: '/products?category=Men' },
    { name: 'Women', path: '/products?category=Women' },
    { name: 'Shoes', path: '/products?category=Shoes' },
  ];

  return (
    <nav className={`fixed w-full z-[60] transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-ash h-16' : 'bg-transparent h-20'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden p-2 hover:bg-ash rounded-full transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Left: Logo & Nav Links Desktop */}
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-black tracking-tighter uppercase flex items-center gap-2 group">
              <motion.div 
                whileHover={{ rotate: 90 }}
                className="w-10 h-10 bg-blackAccent rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-black/20"
              >
                <span className="text-white text-lg">B</span>
              </motion.div>
              <span className="hidden sm:block">BuyHut</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {menuLinks.map(link => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="text-xs font-black uppercase tracking-[0.2em] hover:text-darkAsh transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blackAccent transition-all group-hover:w-full"></span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center space-x-2 md:space-x-5">
            <button 
               onClick={() => setIsSearchOpen(true)}
               className="p-2 hover:bg-ash rounded-full transition-colors group"
            >
              <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
            
            <Link to="/wishlist" className="p-2 hover:bg-ash rounded-full transition-colors group hidden sm:flex">
              <Heart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>

            <div className="relative group">
              <Link to={currentUser ? '/cart' : '/login'} className="p-2 hover:bg-ash rounded-full transition-colors group flex">
                <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
              {currentUser && (
                <div className="absolute top-full right-0 bg-white border border-ash shadow-2xl rounded-2xl p-4 w-56 opacity-0 translate-y-2 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300 z-50">
                   <div className="mb-4 pb-4 border-b border-ash">
                      <p className="text-[10px] font-black uppercase text-darkAsh mb-1">Signed in as</p>
                      <p className="text-xs font-bold truncate">{currentUser.email}</p>
                   </div>
                   <div className="space-y-1">
                      {currentUser.userRole === 'admin' && (
                        <Link to="/admin" className="flex items-center gap-3 w-full text-left text-xs font-bold uppercase p-2 hover:bg-ash rounded-lg transition-colors">
                           <LayoutDashboard className="w-4 h-4" /> Admin Panel
                        </Link>
                      )}
                      <Link to="/wishlist" className="sm:hidden flex items-center gap-3 w-full text-left text-xs font-bold uppercase p-2 hover:bg-ash rounded-lg transition-colors">
                         <Heart className="w-4 h-4" /> Wishlist
                      </Link>
                      <button 
                        onClick={() => { logout(); navigate('/'); }}
                        className="flex items-center gap-3 w-full text-left text-xs font-bold uppercase p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                      >
                         <LogOut className="w-4 h-4" /> Logout
                      </button>
                   </div>
                </div>
              )}
            </div>

            <Link to="/cart" className="relative p-2 hover:bg-ash rounded-full transition-all group">
              <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-blackAccent text-white text-[8px] font-black w-4 h-4 flex items-center justify-center rounded-full shadow-lg ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Global Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-start justify-center pt-32 px-4"
          >
             <motion.div 
               initial={{ scale: 0.9, y: -20 }}
               animate={{ scale: 1, y: 0 }}
               className="bg-white w-full max-w-2xl rounded-[2rem] p-8 shadow-2xl relative"
             >
                <button onClick={() => setIsSearchOpen(false)} className="absolute top-6 right-6 p-2 hover:bg-ash rounded-full transition-colors">
                   <X className="w-6 h-6" />
                </button>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-darkAsh">What are you looking for?</h3>
                <form onSubmit={handleSearchSubmit} className="relative">
                   <input 
                      autoFocus
                      type="text" 
                      placeholder="Type keywords (e.g. Leather, Sneakers, Red)..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-ash/30 border-2 border-transparent focus:border-blackAccent focus:bg-white rounded-2xl py-5 px-8 outline-none transition-all text-lg font-bold"
                   />
                   <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 bg-blackAccent text-white p-3 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all">
                      <Search className="w-6 h-6" />
                   </button>
                </form>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-xs bg-white z-[80] shadow-2xl p-8 flex flex-col"
            >
               <div className="flex justify-between items-center mb-12">
                  <span className="text-xl font-black tracking-tighter uppercase">Menu</span>
                  <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-ash rounded-full">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               
               <nav className="flex-1 space-y-6">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-darkAsh border-b border-ash pb-2">Navigation</p>
                    {menuLinks.map(link => (
                      <Link 
                        key={link.name} 
                        to={link.path} 
                        onClick={() => setIsMenuOpen(false)}
                        className="block text-lg font-bold uppercase tracking-widest hover:translate-x-2 transition-transform"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>

                </nav>

               <div className="pt-8 border-t border-ash">
                  {!currentUser ? (
                    <Link to="/login" onClick={() => setIsMenuOpen(false)} className="btn-primary w-full text-center py-4 rounded-2xl uppercase tracking-widest text-xs font-black">
                      Sign In
                    </Link>
                  ) : (
                    <div className="space-y-4">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-ash flex items-center justify-center font-bold">
                             {currentUser.name?.charAt(0) || 'U'}
                          </div>
                          <div>
                             <p className="text-xs font-bold uppercase truncate">{currentUser.name}</p>
                             <p className="text-[10px] text-darkAsh truncate">{currentUser.email}</p>
                          </div>
                       </div>
                       <button onClick={() => { logout(); setIsMenuOpen(false); navigate('/'); }} className="w-full py-4 text-xs font-black uppercase tracking-widest text-red-600 border border-red-100 rounded-2xl hover:bg-red-50 transition-colors">
                          Logout
                       </button>
                    </div>
                  )}
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
