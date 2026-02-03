import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Calculator, 
  MapPin, 
  MessageCircle, 
  Calendar,
  Users,
  TrendingUp,
  Clock
} from 'lucide-react';
import BentoCard from './BentoCard';

// Counter Animation Component
const AnimatedCounter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {value}{suffix}
      </motion.span>
    </motion.span>
  );
};

const BentoGrid = () => {
  return (
    <section className="py-20 bg-light-bg dark:bg-dark-bg">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-h2-mobile md:text-h2-desktop font-bold mb-4">
            <span className="gradient-text">Todo lo que necesitas</span>
          </h2>
          <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
            Accede a todas las herramientas y recursos para preparar tu aventura Erasmus+
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 lg:gap-6">
          {/* Large Card - Video/Stats (2x2) */}
          <BentoCard colSpan={2} rowSpan={2} delay={0.1} className="relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-eu opacity-90" />
            <div className="absolute inset-0 bg-[url('/images/erasmus-students.jpg')] bg-cover bg-center opacity-30 group-hover:opacity-40 transition-opacity" />
            <div className="relative z-10 h-full flex flex-col justify-between text-white p-2">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-sm mb-4">
                  <TrendingUp className="w-4 h-4" />
                  Estadísticas en vivo
                </span>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">
                  <AnimatedCounter value={2547} /> estudiantes
                </h3>
                <p className="text-white/80">
                  ya han vivido la experiencia Erasmus+ este año
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                  <div className="text-2xl font-bold"><AnimatedCounter value={35} /></div>
                  <div className="text-sm text-white/70">Países</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                  <div className="text-2xl font-bold"><AnimatedCounter value={98} suffix="%" /></div>
                  <div className="text-sm text-white/70">Satisfacción</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-white/10 backdrop-blur-sm">
                  <div className="text-2xl font-bold"><AnimatedCounter value={24} /></div>
                  <div className="text-sm text-white/70">Proyectos</div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Quick Start Card */}
          <BentoCard delay={0.2}>
            <Link to="/solicitud" className="block h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyber-pink/10 dark:bg-cyber-pink/20 flex items-center justify-center mb-4">
                    <ArrowRight className="w-6 h-6 text-cyber-pink" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary dark:text-white mb-2">
                    Empieza Ahora
                  </h3>
                  <p className="text-sm text-text-secondary dark:text-gray-400">
                    Solicita tu plaza en 5 minutos
                  </p>
                </div>
                <div className="mt-4 text-cyber-pink font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Comenzar <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </BentoCard>

          {/* Available Spots Counter */}
          <BentoCard delay={0.3}>
            <div className="h-full flex flex-col justify-between">
              <div className="w-12 h-12 rounded-xl bg-neon-green/10 dark:bg-neon-green/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-neon-green" />
              </div>
              <div>
                <div className="text-4xl font-bold text-text-primary dark:text-white mb-1">
                  <AnimatedCounter value={24} />
                </div>
                <p className="text-sm text-text-secondary dark:text-gray-400">
                  Plazas disponibles
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-neon-green">
                  <Clock className="w-3 h-3" />
                  Cierre: 15 Nov 2025
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Interactive Map Preview */}
          <BentoCard colSpan={2} delay={0.4}>
            <Link to="/destinos" className="block h-full">
              <div className="flex items-center justify-between h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-eu-blue/10 dark:bg-neon-blue/20 flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6 text-eu-blue dark:text-neon-blue" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary dark:text-white mb-2">
                    Explora Destinos
                  </h3>
                  <p className="text-sm text-text-secondary dark:text-gray-400">
                    35 países te esperan
                  </p>
                </div>
                
                {/* Mini Map Preview */}
                <div className="hidden md:block w-40 h-24 rounded-xl overflow-hidden bg-eu-blue/5 dark:bg-eu-blue/10">
                  <svg viewBox="0 0 400 200" className="w-full h-full">
                    {/* Simplified Europe map */}
                    <path
                      d="M200,50 L250,60 L280,80 L300,70 L320,90 L310,120 L290,130 L260,140 L220,160 L180,150 L150,140 L130,120 L140,90 L160,70 L180,60 Z"
                      fill="currentColor"
                      className="text-eu-blue/30 dark:text-neon-blue/30"
                    />
                    {/* Animated dots */}
                    <circle cx="200" cy="100" r="4" className="fill-cyber-pink animate-pulse" />
                    <circle cx="250" cy="90" r="3" className="fill-eu-yellow animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <circle cx="170" cy="110" r="3" className="fill-neon-green animate-pulse" style={{ animationDelay: '1s' }} />
                  </svg>
                </div>
              </div>
            </Link>
          </BentoCard>

          {/* Social Feed Preview */}
          <BentoCard delay={0.5}>
            <Link to="/experiencias" className="block h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-text-primary dark:text-white mb-2">
                    Últimas Experiencias
                  </h3>
                  <div className="flex -space-x-2 mb-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-card bg-gradient-to-br from-cyber-pink to-neon-purple"
                        style={{ 
                          backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`,
                          backgroundSize: 'cover'
                        }}
                      />
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-card bg-eu-blue flex items-center justify-center text-white text-xs font-bold">
                      +12
                    </div>
                  </div>
                </div>
                <p className="text-sm text-text-secondary dark:text-gray-400">
                  "La mejor experiencia de mi vida" - María
                </p>
              </div>
            </Link>
          </BentoCard>

          {/* AI Chatbot Preview */}
          <BentoCard delay={0.6}>
            <div className="h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-neon-purple/10 dark:bg-neon-purple/20 flex items-center justify-center mb-4">
                  <MessageCircle className="w-6 h-6 text-neon-purple" />
                </div>
                <h3 className="text-lg font-bold text-text-primary dark:text-white mb-2">
                  ErasmusAI
                </h3>
                <p className="text-sm text-text-secondary dark:text-gray-400">
                  Tu asistente 24/7
                </p>
              </div>
              <div className="mt-4 p-3 rounded-xl bg-gray-100 dark:bg-dark-bg text-sm">
                "¿Cuánto dinero me dan para ir a Italia?"
              </div>
            </div>
          </BentoCard>

          {/* Calendar / Upcoming Events */}
          <BentoCard delay={0.7}>
            <div className="h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-sunset-orange/10 dark:bg-sunset-orange/20 flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-sunset-orange" />
                </div>
                <h3 className="text-lg font-bold text-text-primary dark:text-white mb-2">
                  Próximo Evento
                </h3>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-sunset-orange/10">
                  <div className="text-center">
                    <div className="text-lg font-bold text-sunset-orange">15</div>
                    <div className="text-xs text-text-secondary dark:text-gray-400">MAR</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary dark:text-white">
                      Sesión Informativa
                    </div>
                    <div className="text-xs text-text-secondary dark:text-gray-400">
                      17:00 - Online
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Calculator Quick Access */}
          <BentoCard delay={0.8}>
            <Link to="/herramientas" className="block h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-eu-yellow/20 flex items-center justify-center mb-4">
                    <Calculator className="w-6 h-6 text-eu-yellow" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary dark:text-white mb-2">
                    Calculadora
                  </h3>
                  <p className="text-sm text-text-secondary dark:text-gray-400">
                    Estima tu beca Erasmus+
                  </p>
                </div>
                <div className="mt-4 text-eu-blue dark:text-neon-green font-medium text-sm flex items-center gap-1">
                  Calcular <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
