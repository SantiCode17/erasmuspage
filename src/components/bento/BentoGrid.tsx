import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  FileText,
  Briefcase,
  Play,
  BookOpen,
  Newspaper,
} from 'lucide-react';
import BentoCard from './BentoCard';

const BentoGrid = () => {
  return (
    <section className="py-12 sm:py-20 bg-light-bg dark:bg-dark-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-h2-mobile md:text-h2-desktop font-bold mb-3">
            <span className="gradient-text">Explora el programa</span>
          </h2>
          <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Descubre las movilidades, los recursos y las oportunidades para estudiantes y docentes
          </p>
        </motion.div>

        {/* Bento Grid — 2 cols mobile, 4 cols desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 auto-rows-[140px] sm:auto-rows-[160px] md:auto-rows-[180px]">

          {/* ── Large Card — Greece Video (2×2) ── */}
          <BentoCard colSpan={2} rowSpan={2} delay={0.1} className="relative overflow-hidden group">
            <Link to="/experiencias" className="block h-full">
              <div className="absolute inset-0 bg-gradient-eu opacity-90" />
              <video
                src="/media/grecia/erasmus-grecia-movilidad.mp4"
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                muted
                loop
                autoPlay
                playsInline
              />
              <div className="relative z-10 h-full flex flex-col justify-between text-white p-1 sm:p-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full bg-white/20 text-xs sm:text-sm mb-2 sm:mb-4">
                    <Play className="w-3 h-3 sm:w-4 sm:h-4" />
                    Movilidad Grecia 2025
                  </span>
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">
                    Erasmus+ en vivo
                  </h3>
                  <p className="text-white/80 text-xs sm:text-sm md:text-base hidden sm:block">
                    7 días de inmersión cultural en Grecia con nuestros estudiantes
                  </p>
                </div>
                <div className="text-white/70 font-medium text-xs sm:text-sm flex items-center gap-1">
                  Ver experiencias <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </div>
            </Link>
          </BentoCard>

          {/* ── Destinations (1×1) ── */}
          <BentoCard delay={0.2}>
            <Link to="/destinos" className="block h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-eu-blue/10 dark:bg-neon-blue/20 flex items-center justify-center mb-2 sm:mb-4">
                    <MapPin className="w-4 h-4 sm:w-6 sm:h-6 text-eu-blue dark:text-neon-blue" />
                  </div>
                  <h3 className="text-sm sm:text-lg font-bold text-text-primary dark:text-white mb-1">
                    Destinos
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 line-clamp-2">
                    Movilidades disponibles en Europa
                  </p>
                </div>
                <div className="mt-2 text-eu-blue dark:text-neon-green font-medium text-xs sm:text-sm flex items-center gap-1">
                  Explorar <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </div>
            </Link>
          </BentoCard>

          {/* ── Job Shadowing (1×1) ── */}
          <BentoCard delay={0.3}>
            <Link to="/job-shadowing" className="block h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-eu-yellow/20 flex items-center justify-center mb-2 sm:mb-4">
                    <Briefcase className="w-4 h-4 sm:w-6 sm:h-6 text-eu-blue" />
                  </div>
                  <h3 className="text-sm sm:text-lg font-bold text-text-primary dark:text-white mb-1">
                    Job Shadowing
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 line-clamp-2">
                    Movilidad docente en centros europeos
                  </p>
                </div>
                <div className="mt-2 text-eu-blue dark:text-neon-green font-medium text-xs sm:text-sm flex items-center gap-1">
                  Más info <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </div>
            </Link>
          </BentoCard>

          {/* ── Guía del Estudiante (1×1) ── */}
          <BentoCard delay={0.4}>
            <Link to="/guia-estudiante" className="block h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-cyber-pink/10 dark:bg-cyber-pink/20 flex items-center justify-center mb-2 sm:mb-4">
                    <BookOpen className="w-4 h-4 sm:w-6 sm:h-6 text-cyber-pink" />
                  </div>
                  <h3 className="text-sm sm:text-lg font-bold text-text-primary dark:text-white mb-1">
                    Guía del Estudiante
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 line-clamp-2">
                    Pasos para participar en Erasmus+
                  </p>
                </div>
                <div className="mt-2 text-cyber-pink font-medium text-xs sm:text-sm flex items-center gap-1">
                  Leer guía <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </div>
            </Link>
          </BentoCard>

          {/* ── Blog (1×1) ── */}
          <BentoCard delay={0.5}>
            <Link to="/blog" className="block h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-neon-purple/10 dark:bg-neon-purple/20 flex items-center justify-center mb-2 sm:mb-4">
                    <Newspaper className="w-4 h-4 sm:w-6 sm:h-6 text-neon-purple" />
                  </div>
                  <h3 className="text-sm sm:text-lg font-bold text-text-primary dark:text-white mb-1">
                    Blog
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 line-clamp-2">
                    Noticias y artículos del programa
                  </p>
                </div>
                <div className="mt-2 text-neon-purple font-medium text-xs sm:text-sm flex items-center gap-1">
                  Leer artículos <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </div>
            </Link>
          </BentoCard>

          {/* ── Resources (2×1 span) ── */}
          <BentoCard colSpan={2} delay={0.6}>
            <Link to="/recursos" className="block h-full">
              <div className="flex items-center gap-3 sm:gap-4 h-full">
                <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-neon-green/10 dark:bg-neon-green/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 sm:w-6 sm:h-6 text-neon-green" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-lg font-bold text-text-primary dark:text-white mb-0.5 sm:mb-1">
                    Recursos y Documentación
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary dark:text-gray-400 line-clamp-1 sm:line-clamp-2">
                    Baremo de selección, cuestionarios, guías y preguntas frecuentes
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-text-secondary flex-shrink-0 hidden sm:block" />
              </div>
            </Link>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
