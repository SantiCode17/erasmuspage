import { motion } from 'framer-motion';
import { Award, Lock, CheckCircle, Stamp, Star, Trophy, Compass, BookOpen, Users, Heart } from 'lucide-react';
import { useUserStore } from '@/store/userStore';

const badges = [
  {
    id: 'primeros-pasos',
    name: 'Primeros Pasos',
    description: 'Completaste tu registro',
    icon: CheckCircle,
    color: 'from-green-400 to-emerald-600',
    xpRequired: 0
  },
  {
    id: 'aventurero',
    name: 'Aventurero',
    description: 'Exploraste todos los destinos',
    icon: Compass,
    color: 'from-blue-400 to-indigo-600',
    xpRequired: 100
  },
  {
    id: 'explorador',
    name: 'Explorador',
    description: 'Visitaste todas las secciones',
    icon: Stamp,
    color: 'from-purple-400 to-violet-600',
    xpRequired: 250
  },
  {
    id: 'estudioso',
    name: 'Estudioso',
    description: 'Leíste toda la guía',
    icon: BookOpen,
    color: 'from-cyan-400 to-teal-600',
    xpRequired: 400
  },
  {
    id: 'inspirado',
    name: 'Inspirado',
    description: 'Viste 5 testimonios',
    icon: Heart,
    color: 'from-pink-400 to-rose-600',
    xpRequired: 500
  },
  {
    id: 'embajador',
    name: 'Embajador',
    description: 'Compartiste en redes',
    icon: Users,
    color: 'from-amber-400 to-orange-600',
    xpRequired: 750
  },
  {
    id: 'calculador',
    name: 'Calculador',
    description: 'Usaste la calculadora de becas',
    icon: Star,
    color: 'from-lime-400 to-green-600',
    xpRequired: 300
  },
  {
    id: 'campeon',
    name: 'Campeón Erasmus',
    description: 'Completaste tu solicitud',
    icon: Trophy,
    color: 'from-yellow-400 to-amber-600',
    xpRequired: 1000
  }
];

const DigitalPassport = () => {
  const { progress } = useUserStore();
  const { xp, level, badges: earnedBadges } = progress;
  const completedSections = progress.tasksCompleted;
  const xpForNextLevel = 500;
  const currentLevelProgress = xp % xpForNextLevel;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 sm:pt-24 min-h-screen"
    >
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Passport Header */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-12"
          >
            <div className="inline-block mb-6">
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
                className="w-24 h-24 mx-auto bg-gradient-to-br from-eu-blue to-eu-blue-dark rounded-2xl flex items-center justify-center shadow-glow-blue"
              >
                <Award className="w-12 h-12 text-eu-gold" />
              </motion.div>
            </div>
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-4">
              Tu <span className="gradient-text">Pasaporte Digital</span>
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Colecciona insignias mientras exploras el mundo Erasmus+
            </p>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto mb-12 bg-gradient-to-br from-eu-blue to-eu-blue-dark rounded-bento p-8 text-white shadow-glow-blue"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-white/70 text-sm">Tu nivel actual</p>
                <p className="text-4xl font-black">Nivel {level}</p>
              </div>
              <div className="text-right">
                <p className="text-white/70 text-sm">XP Total</p>
                <p className="text-4xl font-black">{xp} XP</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Progreso al nivel {level + 1}</span>
                <span>{currentLevelProgress}/{xpForNextLevel} XP</span>
              </div>
              <div className="h-4 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentLevelProgress / xpForNextLevel) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-eu-gold to-yellow-300 rounded-full"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
              <div className="text-center">
                <p className="text-3xl font-bold">{earnedBadges.length}</p>
                <p className="text-sm text-white/70">Insignias</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">{completedSections.length}</p>
                <p className="text-sm text-white/70">Secciones</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">
                  {Math.round((earnedBadges.length / badges.length) * 100)}%
                </p>
                <p className="text-sm text-white/70">Completado</p>
              </div>
            </div>
          </motion.div>

          {/* Badges Grid */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center">Colección de Insignias</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {badges.map((badge, index) => {
                const isEarned = earnedBadges.some(b => b.id === badge.id);
                const Icon = badge.icon;
                
                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className={`relative p-6 rounded-bento text-center ${
                      isEarned
                        ? 'bg-white dark:bg-gray-900 shadow-bento'
                        : 'bg-gray-100 dark:bg-gray-800/50'
                    }`}
                  >
                    {!isEarned && (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-900/60 dark:bg-gray-900/80 rounded-bento z-10">
                        <Lock className="w-8 h-8 text-gray-400" />
                      </div>
                    )}
                    
                    <motion.div
                      animate={isEarned ? { rotate: [0, 10, -10, 0] } : {}}
                      transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                      className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center ${
                        isEarned ? 'shadow-lg' : 'opacity-50'
                      }`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h3 className={`font-bold mb-1 ${!isEarned && 'text-gray-400'}`}>
                      {badge.name}
                    </h3>
                    <p className={`text-xs ${isEarned ? 'text-text-secondary dark:text-gray-400' : 'text-gray-400'}`}>
                      {badge.description}
                    </p>
                    
                    {isEarned && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-neon-green rounded-full flex items-center justify-center"
                      >
                        <CheckCircle className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-text-secondary dark:text-gray-400 mb-4">
              ¿Quieres desbloquear más insignias?
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-neon-pink to-neon-magenta text-white font-bold rounded-xl hover:shadow-glow-pink transition-shadow">
              Explorar más secciones
            </button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default DigitalPassport;
