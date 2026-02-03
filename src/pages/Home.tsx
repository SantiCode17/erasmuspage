import { motion } from 'framer-motion';
import HeroSection from '@/components/hero/HeroSection';
import BentoGrid from '@/components/bento/BentoGrid';
import WhyErasmus from '@/components/sections/WhyErasmus';
import Testimonials from '@/components/sections/Testimonials';
import CTASection from '@/components/sections/CTASection';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Hero Section with 3D Globe */}
      <HeroSection />
      
      {/* Bento Grid Section */}
      <BentoGrid />
      
      {/* Why Erasmus+ Section */}
      <WhyErasmus />
      
      {/* Testimonials Carousel */}
      <Testimonials />
      
      {/* Call to Action */}
      <CTASection />
    </motion.div>
  );
};

export default Home;
