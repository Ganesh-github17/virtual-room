import { motion } from 'framer-motion';
import FittingRoomDashboard from '@/components/FittingRoomDashboard';

const Index = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen"
    >
      <FittingRoomDashboard />
    </motion.div>
  );
};

export default Index;
