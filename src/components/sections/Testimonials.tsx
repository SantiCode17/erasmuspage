import { motion } from 'framer-motion';
import { Quote, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Testimonials = () => {
  return (
    <section className="py-12 sm:py-20 bg-light-bg dark:bg-dark-bg overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyber-pink/10 dark:bg-cyber-pink/20 text-cyber-pink text-sm font-medium mb-4">
            Experiencia Real
          </span>
          <h2 className="text-h2-mobile md:text-h2-desktop font-bold mb-4">
            Movilidad en{' '}
            <span className="gradient-text">Grecia</span>
          </h2>
          <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
            Nuestros estudiantes vivieron una semana de inmersión cultural en Grecia
            dentro del programa Erasmus+.
          </p>
        </motion.div>

        {/* Single Real Testimonial */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card p-6 sm:p-8 md:p-12"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Logo */}
              <div className="relative flex-shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-eu-blue dark:border-neon-green bg-white flex items-center justify-center p-4">
                  <img
                    src="/media/grecia/logo-movilidad-grecia.png"
                    alt="Logo Movilidad Grecia Erasmus+"
                    className="w-full h-full object-contain"
                  />
                </div>
                <Link
                  to="/experiencias"
                  className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-cyber-pink text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <Play className="w-5 h-5 fill-current" />
                </Link>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <Quote className="w-10 h-10 text-eu-blue/20 dark:text-neon-green/20 mb-4" />

                <p className="text-xl md:text-2xl text-text-primary dark:text-white mb-6 leading-relaxed">
                  "Una semana inolvidable en Grecia. La movilidad en grupo nos
                  permitió conocer otra cultura desde dentro, colaborar con
                  estudiantes griegos y crecer como personas. Erasmus+ te cambia
                  la vida."
                </p>

                <div>
                  <h4 className="text-lg font-bold text-text-primary dark:text-white">
                    Estudiantes – Movilidad en grupo
                  </h4>
                  <p className="text-text-secondary dark:text-gray-400">
                    Grecia · 2025 · 7 días
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
