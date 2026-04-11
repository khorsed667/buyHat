import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, products: 0, sales: 0, lowStock: 0 });
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    // In a real app we'd fetch actual aggregations from the backend
    const fetchStats = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
        // Simulating data aggregation
        const users = await axios.get('https://buyhat-server-2.onrender.com/api/users', config);
        const products = await axios.get('https://buyhat-server-2.onrender.com/api/products?limit=100');
        const orders = await axios.get('https://buyhat-server-2.onrender.com/api/orders', config);

        const sales = orders.data.reduce((acc, order) => acc + order.totalPrice, 0);
        const lowStockCount = products.data.products.filter(p => p.stock < 10).length;

        setStats({
          users: users.data.length,
          products: products.data.total,
          sales: sales,
          lowStock: lowStockCount
        });
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    if (currentUser) fetchStats();
  }, [currentUser]);

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold tracking-tighter uppercase mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white border border-ash p-6 rounded-2xl shadow-soft">
          <h3 className="text-sm font-semibold tracking-widest uppercase text-darkAsh mb-2">Total Users</h3>
          <p className="text-4xl font-bold">{stats.users}</p>
        </div>
        <div className="bg-white border border-ash p-6 rounded-2xl shadow-soft">
          <h3 className="text-sm font-semibold tracking-widest uppercase text-darkAsh mb-2">Total Products</h3>
          <p className="text-4xl font-bold">{stats.products}</p>
        </div>
        <div className="bg-white border border-ash p-6 rounded-2xl shadow-soft">
          <h3 className="text-sm font-semibold tracking-widest uppercase text-darkAsh mb-2">Total Sales</h3>
          <p className="text-4xl font-bold">${stats.sales.toFixed(2)}</p>
        </div>
        <div className="bg-white border border-ash p-6 rounded-2xl shadow-soft">
          <h3 className="text-sm font-semibold tracking-widest uppercase text-darkAsh mb-2">Low Stock Alerts</h3>
          <p className="text-4xl font-bold text-red-500">{stats.lowStock}</p>
        </div>
      </div>

      <div className="flex gap-4">
        <Link to="/admin/products" className="btn-primary">Manage Products</Link>
        <Link to="/admin/orders" className="bg-white text-blackAccent border border-blackAccent px-6 py-3 font-semibold rounded hover:bg-ash transition-all">
          Manage Orders
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
