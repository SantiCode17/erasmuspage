import { motion } from 'framer-motion';
import { Users, Play, Calendar, Star, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const Destinations = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 sm:pt-24 min-h-screen"
    >
      {/* Hero */}
      <section className="py-12 bg-gradient-to-br from-eu-blue/5 via-transparent to-eu-yellow/5 dark:from-eu-blue/10 dark:to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-neon-green/10 text-neon-green rounded-full text-sm font-bold mb-4">
              <Award className="w-4 h-4" />
              Movilidad Destacada
            </span>
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-4">
              <span className="gradient-text">Destinos</span> Erasmus+
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Conoce los destinos reales de nuestro programa Erasmus+
            </p>
          </motion.div>

          {/* Featured Greece Card with Video */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento hover:shadow-bento-hover transition-shadow"
          >
            <div className="grid lg:grid-cols-2">
              {/* Video Section */}
              <div className="relative aspect-video lg:aspect-auto">
                <video
                  className="w-full h-full object-cover"
                  controls
                  poster="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800"
                  preload="metadata"
                >
                  <source src="/media/grecia/erasmus-grecia-movilidad.mp4" type="video/mp4" />
                  Tu navegador no soporta vídeos HTML5.
                </video>
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-neon-green text-white text-sm font-bold rounded-full flex items-center gap-1">
                    <Play className="w-3 h-3" /> Vídeo Real
                  </span>
                </div>
              </div>

              {/* Info Section */}
              <div className="p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src="/media/grecia/logo-movilidad-grecia.png"
                      alt="Logo Movilidad Grecia Erasmus+"
                      className="w-16 h-16 object-contain"
                    />
                    <div>
                      <h2 className="text-2xl lg:text-3xl font-black">
                        🇬🇷 Movilidad en Grecia
                      </h2>
                      <p className="text-text-secondary dark:text-gray-400">
                        Movilidad en grupo · 7 días
                      </p>
                    </div>
                  </div>

                  <p className="text-text-secondary dark:text-gray-400 mb-6 text-lg">
                    Experiencia real de nuestro programa Erasmus+ en Grecia. Una movilidad en grupo
                    de 7 días donde estudiantes y docentes comparten aprendizajes, cultura y crean
                    lazos internacionales con centros educativos europeos.
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {['Movilidad en grupo', 'Intercambio cultural', 'Patrimonio histórico', 'Convivencia multicultural'].map(tag => (
                      <span key={tag} className="px-3 py-1 bg-eu-blue/10 text-eu-blue dark:text-neon-blue rounded-full text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <Calendar className="w-5 h-5 mx-auto mb-1 text-eu-blue" />
                    <p className="text-2xl font-black text-eu-blue">7</p>
                    <p className="text-xs text-text-secondary">Días</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <Users className="w-5 h-5 mx-auto mb-1 text-neon-green" />
                    <p className="text-2xl font-black text-neon-green">20</p>
                    <p className="text-xs text-text-secondary">Plazas</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <Star className="w-5 h-5 mx-auto mb-1 text-eu-yellow fill-eu-yellow" />
                    <p className="text-2xl font-black text-eu-yellow">5.0</p>
                    <p className="text-xs text-text-secondary">Valoración</p>
                  </div>
                </div>

                <Link
                  to="/experiencias"
                  className="block w-full py-4 bg-gradient-to-r from-eu-blue to-eu-blue-light text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow text-center"
                >
                  Ver la experiencia completa →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* More destinations coming soon */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-black mb-4">
            Próximamente más destinos
          </h2>
          <p className="text-text-secondary dark:text-gray-400 max-w-xl mx-auto mb-8">
            Estamos trabajando para ofrecer nuevas movilidades. Mientras tanto, explora nuestra
            experiencia en Grecia o consulta las oportunidades de Job Shadowing para docentes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/job-shadowing"
              className="px-6 py-3 bg-eu-blue text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow"
            >
              Job Shadowing (Docentes)
            </Link>
            <Link
              to="/recursos"
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-text-primary dark:text-white font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Recursos y documentos
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Destinations;
