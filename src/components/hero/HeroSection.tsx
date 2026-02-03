import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, Globe2, Award, Calendar } from 'lucide-react';
import InteractiveGlobe, { destinations } from './InteractiveGlobe';

interface DestinationModalData {
  name: string;
  country: string;
  projects: number;
}

const stats = [
  { icon: Users, value: '2,500+', label: 'Estudiantes en movilidad' },
  { icon: Globe2, value: '35', label: 'Países destino' },
  { icon: Award, value: '98%', label: 'Satisfacción' },
  { icon: Calendar, value: '15', label: 'Años de experiencia' },
];

const HeroSection = () => {
  const [selectedDestination, setSelectedDestination] = useState<DestinationModalData | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const handleDestinationClick = (dest: DestinationModalData) => {
    setSelectedDestination(dest);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-light-bg via-white to-light-bg dark:from-dark-bg dark:via-dark-card dark:to-dark-bg" />
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-gradient-to-br from-eu-blue/10 to-transparent blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-gradient-to-tr from-eu-yellow/10 to-transparent blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-80px)] pt-24">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eu-blue/10 dark:bg-neon-green/10 text-eu-blue dark:text-neon-green text-sm font-medium mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              Convocatoria 2025-2026 Abierta
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-h1-mobile md:text-h1-desktop font-black mb-6"
            >
              <span className="gradient-text">Descubre Europa.</span>
              <br />
              <span className="text-text-primary dark:text-white">
                Vive Erasmus+
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-text-secondary dark:text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Más que un viaje, una experiencia que transformará tu vida. 
              Sumérgete en nuevas culturas, haz amigos de toda Europa y 
              crece como persona.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link to="/solicitud" className="btn-primary group">
                Solicita tu Plaza
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <button
                onClick={() => setShowVideoModal(true)}
                className="btn-secondary group"
              >
                <Play className="w-5 h-5 mr-2" />
                Ver Video
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-12 border-t border-gray-200 dark:border-gray-700"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-eu-blue dark:text-neon-green" />
                  <div className="text-2xl md:text-3xl font-bold text-text-primary dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-secondary dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - 3D Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            <InteractiveGlobe
              className="w-full h-full"
              onDestinationClick={handleDestinationClick}
            />
            
            {/* Globe instruction */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center"
            >
              <p className="text-sm text-text-secondary dark:text-gray-400">
                🖱️ Arrastra para explorar • Click en ciudades para ver proyectos
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Destination Modal */}
      {selectedDestination && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedDestination(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-dark-card rounded-bento p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-eu-blue/10 dark:bg-neon-green/10 flex items-center justify-center mx-auto mb-4">
                <Globe2 className="w-8 h-8 text-eu-blue dark:text-neon-green" />
              </div>
              <h3 className="text-2xl font-bold text-text-primary dark:text-white mb-2">
                {selectedDestination.name}
              </h3>
              <p className="text-text-secondary dark:text-gray-400 mb-4">
                {selectedDestination.country}
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eu-yellow/20 text-eu-blue dark:text-eu-yellow font-medium mb-6">
                {selectedDestination.projects} proyectos disponibles
              </div>
              <div className="flex gap-4">
                <Link
                  to={`/destinos?ciudad=${selectedDestination.name}`}
                  className="flex-1 btn-primary"
                >
                  Ver Proyectos
                </Link>
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="flex-1 btn-secondary"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Video Modal */}
      {showVideoModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={() => setShowVideoModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-4xl aspect-video bg-black rounded-bento overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors flex items-center justify-center"
            >
              ✕
            </button>
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Video Erasmus+"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </motion.div>
      )}

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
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
