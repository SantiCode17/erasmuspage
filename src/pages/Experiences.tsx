import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, MapPin, Calendar, Users, Heart, Share2 } from 'lucide-react';

const experiences = [
  {
    id: 1,
    title: 'Movilidad en Grecia – 7 días',
    description: 'Nuestra experiencia real de movilidad en grupo en Grecia. Estudiantes y docentes compartieron aprendizajes, cultura y crearon lazos internacionales durante una semana inolvidable.',
    type: 'video' as const,
    videoSrc: '/media/grecia/erasmus-grecia-movilidad.mp4',
    poster: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800',
    image: '',
    location: 'Grecia',
    date: '2025',
    participants: 20,
    featured: true,
    tags: ['Movilidad en grupo', 'Grecia', '7 días', 'Intercambio cultural'],
  },
  {
    id: 2,
    title: 'Descubriendo la cultura griega',
    description: 'Visitas a sitios históricos, talleres interculturales y convivencia con estudiantes europeos en un entorno de aprendizaje único.',
    type: 'image' as const,
    image: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=800',
    poster: '',
    location: 'Grecia',
    date: '2025',
    participants: 20,
    featured: false,
    tags: ['Cultura', 'Historia', 'Patrimonio'],
  },
  {
    id: 3,
    title: 'Trabajando juntos por Europa',
    description: 'Sesiones de trabajo colaborativo entre centros educativos de diferentes países europeos, compartiendo metodologías y buenas prácticas.',
    type: 'image' as const,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
    poster: '',
    location: 'Grecia',
    date: '2025',
    participants: 20,
    featured: false,
    tags: ['Colaboración', 'Educación', 'Innovación'],
  },
  {
    id: 4,
    title: 'Convivencia multicultural',
    description: 'Momentos de convivencia y amistad entre estudiantes de diferentes nacionalidades europeas, creando recuerdos que duran toda la vida.',
    type: 'image' as const,
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
    poster: '',
    location: 'Grecia',
    date: '2025',
    participants: 20,
    featured: false,
    tags: ['Amistad', 'Diversidad', 'Convivencia'],
  },
  {
    id: 5,
    title: 'Aprendizaje experiencial',
    description: 'Actividades de aprendizaje fuera del aula, conectando con el entorno y la naturaleza griega mientras se desarrollan competencias clave.',
    type: 'image' as const,
    image: 'https://images.unsplash.com/photo-1503917988258-f87a78e3c995?w=800',
    poster: '',
    location: 'Grecia',
    date: '2025',
    participants: 20,
    featured: false,
    tags: ['Aprendizaje', 'Naturaleza', 'Competencias'],
  },
  {
    id: 6,
    title: 'Gastronomía y tradiciones',
    description: 'Explorando la riquísima gastronomía griega y sus tradiciones milenarias como parte integral de la experiencia de intercambio cultural.',
    type: 'image' as const,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    poster: '',
    location: 'Grecia',
    date: '2025',
    participants: 20,
    featured: false,
    tags: ['Gastronomía', 'Tradiciones', 'Cultura'],
  },
];

const Experiences = () => {
  const [selectedExperience, setSelectedExperience] = useState<typeof experiences[0] | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 sm:pt-24 min-h-screen"
    >
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-eu-blue/5 via-transparent to-cyber-pink/5 dark:from-eu-blue/10 dark:to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-cyber-pink/10 text-cyber-pink rounded-full text-sm font-bold mb-4">
              <Heart className="w-4 h-4" />
              Experiencias Reales
            </span>
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-6 text-center">
              <span className="gradient-text">Experiencias</span> Erasmus+
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 text-center max-w-2xl mx-auto">
              Descubre las experiencias reales de nuestro programa Erasmus+. Vídeos, fotos e historias 
              de estudiantes y docentes que ya han vivido la aventura.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Video Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento">
              <div className="grid lg:grid-cols-5">
                {/* Video */}
                <div className="lg:col-span-3 relative">
                  <div className="aspect-video">
                    <video
                      className="w-full h-full object-cover"
                      controls
                      poster="https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800"
                      preload="metadata"
                      playsInline
                    >
                      <source src="/media/grecia/erasmus-grecia-movilidad.mp4" type="video/mp4" />
                      Tu navegador no soporta vídeos HTML5.
                    </video>
                  </div>
                </div>

                {/* Video Info */}
                <div className="lg:col-span-2 p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 bg-neon-green text-white text-xs font-bold rounded-full">
                        ★ Destacado
                      </span>
                      <span className="px-3 py-1 bg-eu-blue/10 text-eu-blue text-xs font-medium rounded-full flex items-center gap-1">
                        <Play className="w-3 h-3" /> Vídeo Real
                      </span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-black mb-4">
                      Movilidad en Grecia
                    </h2>
                    <p className="text-text-secondary dark:text-gray-400 mb-6">
                      Revive nuestra experiencia real de movilidad en grupo en Grecia. 
                      7 días de aprendizaje, cultura e intercambio internacional con estudiantes 
                      y docentes de toda Europa.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {['Movilidad en grupo', 'Grecia', '7 días', 'Intercambio cultural'].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-text-secondary text-xs rounded-full">
                          #{tag.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <Calendar className="w-4 h-4 mx-auto mb-1 text-eu-blue" />
                      <p className="text-sm font-bold">7 días</p>
                      <p className="text-xs text-text-secondary">Duración</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <Users className="w-4 h-4 mx-auto mb-1 text-neon-green" />
                      <p className="text-sm font-bold">20</p>
                      <p className="text-xs text-text-secondary">Participantes</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <MapPin className="w-4 h-4 mx-auto mb-1 text-cyber-pink" />
                      <p className="text-sm font-bold">Grecia</p>
                      <p className="text-xs text-text-secondary">Destino</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Experience Gallery */}
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-8 text-center"
          >
            Galería de <span className="gradient-text">Experiencias</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.filter(e => !e.featured).map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedExperience(exp)}
                className="bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento hover:shadow-bento-hover cursor-pointer group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={exp.image || exp.poster}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-bold">{exp.title}</p>
                    <p className="text-white/80 text-sm">{exp.location} · {exp.date}</p>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-xs font-bold rounded-full flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-eu-blue" />
                      {exp.location}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold mb-2 group-hover:text-eu-blue transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-text-secondary dark:text-gray-400 text-sm line-clamp-2">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {exp.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs text-text-secondary rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-eu text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Quieres vivir tu propia experiencia?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Únete a nuestro programa Erasmus+ y crea tus propios recuerdos inolvidables
            </p>
            <a
              href="/solicitud"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-eu-blue font-bold rounded-xl hover:bg-eu-yellow transition-colors"
            >
              Solicitar Plaza
              <Share2 className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Experience Detail Modal */}
      <AnimatePresence>
        {selectedExperience && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedExperience(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 rounded-bento max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedExperience.image || selectedExperience.poster}
                  alt={selectedExperience.title}
                  className="w-full h-64 object-cover"
                />
                <button
                  onClick={() => setSelectedExperience(null)}
                  className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-black mb-3">{selectedExperience.title}</h2>
                <p className="text-text-secondary dark:text-gray-400 mb-6 text-lg">
                  {selectedExperience.description}
                </p>
                <div className="flex items-center gap-6 mb-6 text-sm text-text-secondary">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-eu-blue" />
                    {selectedExperience.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-neon-green" />
                    {selectedExperience.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-cyber-pink" />
                    {selectedExperience.participants} participantes
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedExperience.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-eu-blue/10 text-eu-blue rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Experiences;
