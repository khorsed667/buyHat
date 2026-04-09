import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { motion } from 'framer-motion';

const AdminLayout = () => {
  return (
    <div className="flex bg-white min-h-[calc(100vh-80px)]">
      <AdminSidebar />
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
        <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
};

export default AdminLayout;
