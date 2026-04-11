import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Users, ShoppingBag, DollarSign, AlertTriangle, TrendingUp, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminAnalytics = () => {
  const [stats, setStats] = useState({ users: 0, products: 0, sales: 0, lowStock: 0 });
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
        
        // Parallel fetching
        const [usersRes, productsRes, ordersRes] = await Promise.all([
          axios.get('https://buyhat-server-2.onrender.com/api/users', config),
          axios.get('https://buyhat-server-2.onrender.com/api/products?limit=1000'),
          axios.get('https://buyhat-server-2.onrender.com/api/orders', config)
        ]);

        const sales = ordersRes.data.reduce((acc, order) => acc + order.totalPrice, 0);
        const lowStockCount = productsRes.data.products.filter(p => p.stock < 10).length;

        setStats({
          users: usersRes.data.length,
          products: productsRes.data.total,
          sales: sales,
          lowStock: lowStockCount
        });
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };
    if (currentUser) fetchStats();
  }, [currentUser]);

  const cards = [
    { title: 'Total Users', value: stats.users, icon: <Users className="w-6 h-6 text-blue-500" />, trend: '+12%', color: 'from-blue-50 to-white' },
    { title: 'Total Products', value: stats.products, icon: <ShoppingBag className="w-6 h-6 text-purple-500" />, trend: '+4%', color: 'from-purple-50 to-white' },
    { title: 'Total Sales', value: `$${stats.sales.toFixed(2)}`, icon: <DollarSign className="w-6 h-6 text-green-500" />, trend: '+28%', color: 'from-green-50 to-white' },
    { title: 'Low Stock', value: stats.lowStock, icon: <AlertTriangle className="w-6 h-6 text-red-500" />, trend: 'Warning', color: 'from-red-50 to-white' },
  ];

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blackAccent"></div>
    </div>
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase mb-2">Analytics Overview</h1>
          <p className="text-darkAsh text-sm uppercase tracking-widest">Real-time platform performance</p>
        </div>
        <div className="bg-ash px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
           Live Data
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {cards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-6 rounded-3xl border border-ash bg-gradient-to-br ${card.color} shadow-soft relative overflow-hidden group`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-white rounded-2xl shadow-sm border border-ash group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <div className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest ${card.trend === 'Warning' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                {card.trend}
              </div>
            </div>
            <div>
              <p className="text-darkAsh text-xs font-bold uppercase tracking-[0.15em] mb-1">{card.title}</p>
              <p className="text-3xl font-bold tracking-tighter">{card.value}</p>
            </div>
            {/* Subtle background icon */}
            <div className="absolute -bottom-4 -right-4 opacity-[0.03] transform group-hover:scale-150 transition-transform duration-500">
               {card.icon}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-ash rounded-3xl p-8 shadow-soft">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold uppercase tracking-widest text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Sales Performance
            </h3>
            <button className="text-[10px] font-bold uppercase tracking-widest text-darkAsh hover:text-blackAccent">View Detailed Report &rarr;</button>
          </div>
          <div className="h-64 bg-ash/20 rounded-2xl flex items-center justify-center border border-dashed border-ash">
             <p className="text-darkAsh text-xs uppercase tracking-widest">Chart Visualization Coming Soon</p>
          </div>
        </div>

        <div className="bg-blackAccent text-white rounded-3xl p-8 shadow-lg relative overflow-hidden">
           <h3 className="font-bold uppercase tracking-widest text-sm mb-6 flex items-center gap-2 relative z-10">
              <ArrowUpRight className="w-4 h-4" /> Quick Insights
           </h3>
           <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold">1</div>
                 <div>
                    <p className="text-xs text-white/60 uppercase tracking-widest mb-1">Top Selling Category</p>
                    <p className="text-sm font-bold uppercase">Shoes Collection</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold">2</div>
                 <div>
                    <p className="text-xs text-white/60 uppercase tracking-widest mb-1">Conversion Rate</p>
                    <p className="text-sm font-bold uppercase">3.2% (+0.5% WoW)</p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center font-bold">3</div>
                 <div>
                    <p className="text-xs text-white/60 uppercase tracking-widest mb-1">Stock Health</p>
                    <p className="text-sm font-bold uppercase">{stats.lowStock > 5 ? 'Needs Attention' : 'Excellent'}</p>
                 </div>
              </div>
           </div>
           {/* Decorative element */}
           <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
