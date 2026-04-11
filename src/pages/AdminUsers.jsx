import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, Shield, Mail, Calendar, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { currentUser } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${currentUser.firebaseUid}` } };
        const { data } = await axios.get('https://buyhat-server-2.onrender.com/api/users', config);
        setUsers(data);
      } catch (error) {
        console.error('Failed to fetch users:', error);
      } finally {
        setLoading(false);
      }
    };
    if (currentUser) fetchUsers();
  }, [currentUser]);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blackAccent"></div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter uppercase mb-2">Platform Users</h1>
          <p className="text-darkAsh text-sm uppercase tracking-widest font-semibold flex items-center gap-2">
             <Shield className="w-4 h-4 text-green-500" /> Authorized Administration
          </p>
        </div>
        
        <div className="relative max-w-sm w-full">
           <input 
              type="text" 
              placeholder="Search by name or email..."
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
                <th className="p-6">User Identity</th>
                <th className="p-6">Role / Access</th>
                <th className="p-6">Joined Date</th>
                <th className="p-6">Firebase UID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ash/50">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-10 text-center text-darkAsh italic text-sm">No users found matching your search.</td>
                </tr>
              ) : (
                filteredUsers.map((user, idx) => (
                  <motion.tr 
                    key={user._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-ash/20 transition-colors group"
                  >
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-blackAccent text-white flex items-center justify-center font-bold text-xs">
                           {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-sm tracking-tight">{user.name}</p>
                          <div className="flex items-center gap-1 text-xs text-darkAsh">
                             <Mail className="w-3 h-3" /> {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                       <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                          user.userRole === 'admin' 
                            ? 'bg-purple-100 text-purple-700' 
                            : 'bg-blue-100 text-blue-700'
                       }`}>
                          {user.userRole === 'admin' && <Shield className="w-2 h-2" />}
                          {user.userRole}
                       </span>
                    </td>
                    <td className="p-6">
                       <div className="flex items-center gap-2 text-xs text-darkAsh font-semibold">
                          <Calendar className="w-3 h-3" /> {new Date(user.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                       </div>
                    </td>
                    <td className="p-6 text-[10px] font-mono text-darkAsh opacity-60 group-hover:opacity-100 transition-opacity">
                       {user.firebaseUid}
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
