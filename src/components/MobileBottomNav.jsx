import { Link, useLocation } from 'react-router-dom';
import { Home, Search, LayoutGrid, User, Heart } from 'lucide-react';

const MobileBottomNav = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: <Home className="w-5 h-5" /> },
    { name: 'Shop', path: '/products', icon: <LayoutGrid className="w-5 h-5" /> },
    { name: 'Search', path: '/products?search=', icon: <Search className="w-5 h-5" />, isSearchTrigger: true },
    { name: 'Wishlist', path: '/wishlist', icon: <Heart className="w-5 h-5" /> },
    { name: 'Account', path: '/login', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-ash z-50 h-16 px-4 flex items-center justify-between pb-safe">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.name}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              isActive ? 'text-blackAccent' : 'text-darkAsh hover:text-blackAccent'
            }`}
          >
            <div className={`p-1 rounded-lg ${isActive ? 'bg-ash shadow-sm' : ''}`}>
               {item.icon}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">{item.name}</span>
          </Link>
        );
      })}
    </div>
  );
};

export default MobileBottomNav;
