import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, MapPin, GraduationCap } from 'lucide-react';
import { useCMSStore } from '@/store/cmsStore';
import InteractiveGlobe from './InteractiveGlobe';

const HeroSection = () => {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const settings = useCMSStore(s => s.settings);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-light-bg via-white to-light-bg dark:from-dark-bg dark:via-dark-card dark:to-dark-bg" />

      {/* Subtle background accents */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-gradient-to-br from-eu-blue/10 to-transparent blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-gradient-to-tr from-eu-yellow/10 to-transparent blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center min-h-[calc(100vh-80px)] pt-20 sm:pt-24 pb-12 sm:pb-16">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eu-blue/10 dark:bg-neon-green/10 text-eu-blue dark:text-neon-green text-sm font-medium mb-4"
            >
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              {settings.erasmusCode} · Programa Activo
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-h1-mobile md:text-h1-desktop font-black mb-4"
            >
              <span className="gradient-text">Descubre Europa.</span>
              <br />
              <span className="text-text-primary dark:text-white">Vive Erasmus+</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 justify-center lg:justify-start mb-4"
            >
              <span className="inline-flex items-center gap-1.5 text-sm text-text-secondary dark:text-gray-400">
                <GraduationCap className="w-4 h-4" />
                {settings.instituteName}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-text-secondary dark:text-gray-400">
                <MapPin className="w-4 h-4" />
                {settings.city}, Valencia
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-text-secondary dark:text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              {settings.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Link to="/proyecto-ka122" className="btn-primary group text-center">
                Proyecto Democralfa
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform inline" />
              </Link>

              <button
                onClick={() => setShowVideoModal(true)}
                className="btn-secondary group text-center"
              >
                <Play className="w-5 h-5 mr-2 inline" />
                Ver Vídeo de Grecia
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column — 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative h-[280px] sm:h-[350px] md:h-[400px] lg:h-[480px]"
          >
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border-4 border-eu-blue/20 border-t-eu-blue animate-spin" />
              </div>
            }>
              <InteractiveGlobe className="w-full h-full" />
            </Suspense>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideoModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={() => setShowVideoModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="relative w-full max-w-4xl aspect-video bg-black rounded-bento overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors flex items-center justify-center"
            >
              ✕
            </button>
            <video
              src="/media/grecia/erasmus-grecia-movilidad.mp4"
              title="Movilidad Erasmus+ en Grecia"
              className="w-full h-full object-contain"
              controls
              autoPlay
              playsInline
            />
          </motion.div>
        </motion.div>
      )}

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 rounded-full border-2 border-text-secondary dark:border-gray-600 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 rounded-full bg-text-secondary dark:bg-gray-600"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
