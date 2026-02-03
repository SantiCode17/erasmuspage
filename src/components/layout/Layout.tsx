import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import ChatWidget from '../chat/ChatWidget';
import CustomCursor from '../ui/CustomCursor';
import SkipLink from '../ui/SkipLink';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <SkipLink />
      <CustomCursor />
      <Header />
      
      <motion.main
        id="main-content"
        role="main"
        className="flex-1"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Outlet />
      </motion.main>
      
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default Layout;
