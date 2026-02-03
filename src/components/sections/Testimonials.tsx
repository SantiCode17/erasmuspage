import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Play, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'María García',
    destination: 'Roma, Italia',
    year: '2024',
    avatar: 'https://i.pravatar.cc/150?img=1',
    quote: 'La mejor experiencia de mi vida. Volví siendo una persona completamente diferente, más abierta y segura de mí misma.',
    rating: 5,
    videoUrl: 'https://youtube.com/watch?v=example1',
  },
  {
    id: 2,
    name: 'Carlos Martínez',
    destination: 'Berlín, Alemania',
    year: '2024',
    avatar: 'https://i.pravatar.cc/150?img=2',
    quote: 'Aprendí alemán, hice amigos de toda Europa y descubrí una pasión por la tecnología que ahora es mi carrera.',
    rating: 5,
    videoUrl: 'https://youtube.com/watch?v=example2',
  },
  {
    id: 3,
    name: 'Laura Fernández',
    destination: 'París, Francia',
    year: '2023',
    avatar: 'https://i.pravatar.cc/150?img=3',
    quote: 'Tres meses que cambiaron mi perspectiva del mundo. Recomiendo Erasmus+ a todos los estudiantes.',
    rating: 5,
    videoUrl: 'https://youtube.com/watch?v=example3',
  },
  {
    id: 4,
    name: 'David López',
    destination: 'Ámsterdam, Países Bajos',
    year: '2024',
    avatar: 'https://i.pravatar.cc/150?img=4',
    quote: 'Una aventura increíble. La organización fue perfecta y el apoyo constante. ¡Repetiría sin dudarlo!',
    rating: 5,
    videoUrl: 'https://youtube.com/watch?v=example4',
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 bg-light-bg dark:bg-dark-bg overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyber-pink/10 dark:bg-cyber-pink/20 text-cyber-pink text-sm font-medium mb-4">
            Experiencias Reales
          </span>
          <h2 className="text-h2-mobile md:text-h2-desktop font-bold mb-4">
            Lo que dicen nuestros{' '}
            <span className="gradient-text">estudiantes</span>
          </h2>
          <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
            Miles de estudiantes ya han vivido la experiencia Erasmus+. 
            Descubre sus historias y déjate inspirar.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 z-10 w-12 h-12 rounded-full bg-white dark:bg-dark-card shadow-lg flex items-center justify-center text-text-primary dark:text-white hover:bg-eu-blue hover:text-white dark:hover:bg-neon-green dark:hover:text-dark-bg transition-colors"
            aria-label="Testimonio anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 z-10 w-12 h-12 rounded-full bg-white dark:bg-dark-card shadow-lg flex items-center justify-center text-text-primary dark:text-white hover:bg-eu-blue hover:text-white dark:hover:bg-neon-green dark:hover:text-dark-bg transition-colors"
            aria-label="Siguiente testimonio"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonial Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bento-card p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Avatar and Video */}
                <div className="relative flex-shrink-0">
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-eu-blue dark:border-neon-green">
                    <img
                      src={currentTestimonial.avatar}
                      alt={currentTestimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-cyber-pink text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current" />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <Quote className="w-10 h-10 text-eu-blue/20 dark:text-neon-green/20 mb-4" />
                  
                  <p className="text-xl md:text-2xl text-text-primary dark:text-white mb-6 leading-relaxed">
                    "{currentTestimonial.quote}"
                  </p>

                  {/* Rating */}
                  <div className="flex justify-center md:justify-start gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < currentTestimonial.rating
                            ? 'text-eu-yellow fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Author Info */}
                  <div>
                    <h4 className="text-lg font-bold text-text-primary dark:text-white">
                      {currentTestimonial.name}
                    </h4>
                    <p className="text-text-secondary dark:text-gray-400">
                      {currentTestimonial.destination} • {currentTestimonial.year}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-eu-blue dark:bg-neon-green w-8'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                }`}
                aria-label={`Ir al testimonio ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-text-secondary dark:text-gray-400 mb-4">
            Únete a más de 2,500 estudiantes satisfechos
          </p>
          <div className="flex justify-center -space-x-3">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-white dark:border-dark-card"
                style={{
                  backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 20})`,
                  backgroundSize: 'cover',
                }}
              />
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-white dark:border-dark-card bg-eu-blue flex items-center justify-center text-white text-xs font-bold">
              +2k
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
