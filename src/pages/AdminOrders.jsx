import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Package, Truck, CheckCircle, Clock, Search, ChevronDown, User, Calendar, CreditCard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchOrders();
  }, [currentUser]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      const { data } = await axios.get('https://buyhat-server-2.onrender.com/api/orders', config);
      setOrders(data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      await axios.put(`https://buyhat-server-2.onrender.com/api/orders/${id}/status`, { status: newStatus }, config);
      fetchOrders();
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const filteredOrders = orders.filter(order => 
    order._id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (order.user?.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Shipped': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending': return <Clock className="w-3 h-3" />;
      case 'Shipped': return <Truck className="w-3 h-3" />;
      case 'Completed': return <CheckCircle className="w-3 h-3" />;
      default: return null;
    }
  };

  if (loading && orders.length === 0) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blackAccent text-black"></div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase mb-2">Order Management</h1>
          <p className="text-darkAsh text-sm uppercase tracking-widest font-semibold flex items-center gap-2">
             <Package className="w-4 h-4 text-blackAccent" /> Total Transactions: {orders.length}
          </p>
        </div>
        
        <div className="relative max-w-sm w-full">
           <input 
              type="text" 
              placeholder="Search by ID or customer name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-ash/50 border border-ash focus:border-blackAccent focus:bg-white rounded-full py-3 px-6 pl-12 outline-none transition-all duration-300 text-sm"
           />
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-darkAsh w-5 h-5" />
        </div>
      </div>

      <div className="bg-white border border-ash rounded-3xl shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-ash/30 text-[10px] tracking-[0.2em] uppercase text-darkAsh font-black">
                <th className="p-6">Order ID & Date</th>
                <th className="p-6">Customer Details</th>
                <th className="p-6">Total Amount</th>
                <th className="p-6">Status Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ash/50">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-20 text-center text-darkAsh italic">No orders found matching your search criteria.</td>
                </tr>
              ) : (
                <AnimatePresence>
                  {filteredOrders.map((order, idx) => (
                    <motion.tr 
                      key={order._id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="hover:bg-ash/10 transition-colors group"
                    >
                      <td className="p-6">
                         <div className="flex flex-col">
                            <span className="text-xs font-mono font-bold text-darkAsh">#{order._id.substring(order._id.length - 8).toUpperCase()}</span>
                            <span className="text-xs flex items-center gap-1 text-darkAsh mt-1"><Calendar className="w-3 h-3" /> {new Date(order.createdAt).toLocaleDateString()}</span>
                         </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-ash flex items-center justify-center">
                             <User className="w-4 h-4 text-darkAsh" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-sm tracking-tight">{order.user?.name || 'Guest User'}</span>
                            <span className="text-[10px] text-darkAsh font-semibold truncate lowercase">{order.user?.email || 'N/A'}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-6">
                         <div className="flex flex-col">
                            <span className="font-bold text-sm text-blackAccent flex items-center gap-1">
                               <CreditCard className="w-3 h-3 text-darkAsh" /> ${order.totalPrice.toFixed(2)}
                            </span>
                            <span className="text-[10px] text-darkAsh mt-1 uppercase tracking-widest">{order.orderItems.length} Items Purchased</span>
                         </div>
                      </td>
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                           <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-[0.1em] flex items-center gap-2 ${getStatusStyle(order.status)}`}>
                              {getStatusIcon(order.status)}
                              {order.status}
                           </div>
                           <div className="relative group/select">
                              <select 
                                value={order.status} 
                                onChange={(e) => updateStatus(order._id, e.target.value)}
                                className="appearance-none bg-ash p-2 px-8 rounded-lg text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-blackAccent hover:text-white transition-all outline-none"
                              >
                                <option value="Pending">Process: Pending</option>
                                <option value="Shipped">Process: Shipped</option>
                                <option value="Completed">Process: Completed</option>
                              </select>
                              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 pointer-events-none group-hover/select:text-white" />
                           </div>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
