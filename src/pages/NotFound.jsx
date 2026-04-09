import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-white text-blackAccent overflow-hidden relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center z-10"
      >
        <h1 className="text-9xl font-bold tracking-tighter mb-4">404</h1>
        <p className="text-2xl font-light uppercase tracking-widest text-darkAsh mb-8">
          Page Not Found
        </p>
        <Link 
          to="/" 
          className="btn-primary uppercase tracking-widest text-sm inline-block shadow-lg"
        >
          Back to Home
        </Link>
      </motion.div>
      
      {/* Background decoration */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
        className="absolute w-[800px] h-[800px] border-[40px] border-ash/20 rounded-full -top-1/4 -left-1/4 -z-10"
      />
    </div>
  );
};

export default NotFound;
