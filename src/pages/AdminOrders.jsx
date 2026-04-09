import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      const { data } = await axios.get('http://localhost:5000/api/orders', config);
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
      await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status: newStatus }, config);
      fetchOrders();
    } catch (error) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold tracking-tighter uppercase mb-8">Manage Orders</h1>

      <div className="bg-white border border-ash rounded-2xl shadow-soft overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-ash text-xs tracking-widest uppercase text-darkAsh">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">User</th>
              <th className="p-4">Date</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
              <th className="p-4">Update</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id} className="border-b border-ash last:border-0 hover:bg-gray-50">
                <td className="p-4 text-xs tabular-nums">{order._id.substring(0, 10)}...</td>
                <td className="p-4">{order.user?.name || 'Guest'}</td>
                <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="p-4">${order.totalPrice.toFixed(2)}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs text-white ${
                    order.status === 'Pending' ? 'bg-yellow-500' : 
                    order.status === 'Completed' ? 'bg-green-500' : 'bg-blue-500' // Shipped
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4">
                  <select 
                    value={order.status} 
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className="border border-ash bg-white rounded p-1 text-sm outline-none"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Shipped">Shipped</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
