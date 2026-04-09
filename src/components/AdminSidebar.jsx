import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Truck, Users, BarChart3, ChevronRight } from 'lucide-react';

const AdminSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { name: 'Products', path: '/admin/products', icon: <ShoppingBag className="w-5 h-5" /> },
    { name: 'Orders', path: '/admin/orders', icon: <Truck className="w-5 h-5" /> },
    { name: 'Users', path: '/admin/users', icon: <Users className="w-5 h-5" /> },
  ];

  return (
    <div className="w-64 bg-white border-r border-ash h-[calc(100vh-80px)] sticky top-20 hidden md:block">
      <div className="p-6">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-darkAsh mb-8">Admin Panel</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 group ${
                  isActive 
                    ? 'bg-blackAccent text-white shadow-lg shadow-black/10' 
                    : 'text-darkAsh hover:bg-ash/50 hover:text-blackAccent'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span className="text-sm font-semibold tracking-wide">{item.name}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0'}`} />
              </Link>
            );
          })}
        </nav>
      </div>
      
      {/* Mini Profile / Bottom section */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-ash">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-ash flex items-center justify-center text-[10px] font-bold">AD</div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">Admin Manager</p>
            <p className="text-[10px] text-darkAsh truncate">adminiku@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
