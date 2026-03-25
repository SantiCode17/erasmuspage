import { motion } from 'framer-motion';
import { Globe2, Users, Briefcase, Heart, Award, Lightbulb } from 'lucide-react';

const benefits = [
  {
    icon: Globe2,
    title: 'Experiencia Internacional',
    description: 'Sumérgete en una nueva cultura, aprende un idioma y amplía tus horizontes.',
    color: 'from-eu-blue to-eu-blue-light',
  },
  {
    icon: Users,
    title: 'Networking Europeo',
    description: 'Conoce estudiantes de toda Europa y crea amistades que durarán toda la vida.',
    color: 'from-cyber-pink to-neon-purple',
  },
  {
    icon: Briefcase,
    title: 'Impulso Profesional',
    description: 'Mejora tu CV y destaca en el mercado laboral con una experiencia internacional.',
    color: 'from-neon-green to-neon-blue',
  },
  {
    icon: Heart,
    title: 'Crecimiento Personal',
    description: 'Desarrolla independencia, madurez y habilidades para enfrentar cualquier desafío.',
    color: 'from-sunset-orange to-sunset-yellow',
  },
  {
    icon: Award,
    title: 'Certificación Oficial',
    description: 'Recibe el Europass Mobility y certificados reconocidos en toda la Unión Europea.',
    color: 'from-eu-yellow to-sunset-orange',
  },
  {
    icon: Lightbulb,
    title: 'Nuevas Perspectivas',
    description: 'Abre tu mente a nuevas formas de pensar, trabajar y vivir.',
    color: 'from-neon-purple to-cyber-pink',
  },
];

const WhyErasmus = () => {
  return (
    <section className="py-12 sm:py-20 bg-white dark:bg-dark-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-eu-blue/10 dark:bg-neon-green/10 text-eu-blue dark:text-neon-green text-sm font-medium mb-4">
            ¿Por qué Erasmus+?
          </span>
          <h2 className="text-h2-mobile md:text-h2-desktop font-bold mb-4">
            Una experiencia que{' '}
            <span className="gradient-text">transforma vidas</span>
          </h2>
          <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto text-lg">
            El programa Erasmus+ lleva décadas transformando la educación en Europa.
            Descubre por qué participar es una de las mejores decisiones que puedes tomar.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="bento-card h-full">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-text-primary dark:text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-text-secondary dark:text-gray-400">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 p-5 sm:p-8 rounded-bento bg-gradient-eu text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2">10M+</div>
              <div className="text-white/80 text-xs sm:text-base">Participantes desde 1987</div>
            </div>
            <div>
              <div className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2">33</div>
              <div className="text-white/80 text-xs sm:text-base">Países participantes</div>
            </div>
            <div>
              <div className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2">€26B</div>
              <div className="text-white/80 text-xs sm:text-base">Presupuesto 2021-2027</div>
            </div>
            <div>
              <div className="text-2xl sm:text-4xl font-bold mb-1 sm:mb-2">98%</div>
              <div className="text-white/80 text-xs sm:text-base">Recomendarían Erasmus+</div>
            </div>
          </div>
          <p className="text-white/50 text-xs text-center mt-4">
            Fuente: Comisión Europea — erasmus-plus.ec.europa.eu
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyErasmus;
