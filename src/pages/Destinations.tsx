import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Clock, Euro, Star, X } from 'lucide-react';

const destinations = [
  {
    id: 1,
    country: 'Italia',
    city: 'Roma',
    flag: '🇮🇹',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
    spots: 12,
    duration: '3 meses',
    monthlyGrant: 350,
    rating: 4.9,
    highlights: ['Coliseo', 'Vaticano', 'Pizza auténtica'],
    description: 'Sumérgete en la cuna de la civilización occidental mientras estudias en instituciones de renombre.'
  },
  {
    id: 2,
    country: 'Francia',
    city: 'París',
    flag: '🇫🇷',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    spots: 8,
    duration: '3 meses',
    monthlyGrant: 400,
    rating: 4.8,
    highlights: ['Torre Eiffel', 'Louvre', 'Croissants'],
    description: 'La ciudad del amor y las luces te espera con su rica cultura y gastronomía.'
  },
  {
    id: 3,
    country: 'Alemania',
    city: 'Berlín',
    flag: '🇩🇪',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800',
    spots: 15,
    duration: '4 meses',
    monthlyGrant: 380,
    rating: 4.7,
    highlights: ['Historia viva', 'Vida nocturna', 'Innovación'],
    description: 'Una ciudad que combina historia profunda con una vibrante escena cultural moderna.'
  },
  {
    id: 4,
    country: 'Países Bajos',
    city: 'Ámsterdam',
    flag: '🇳🇱',
    image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800',
    spots: 6,
    duration: '3 meses',
    monthlyGrant: 420,
    rating: 4.9,
    highlights: ['Canales', 'Bicicletas', 'Museos'],
    description: 'Descubre la tolerancia y creatividad en esta ciudad única sobre el agua.'
  },
  {
    id: 5,
    country: 'Portugal',
    city: 'Lisboa',
    flag: '🇵🇹',
    image: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=800',
    spots: 10,
    duration: '3 meses',
    monthlyGrant: 320,
    rating: 4.8,
    highlights: ['Pastéis de nata', 'Fado', 'Playas'],
    description: 'La perla del Atlántico te ofrece una experiencia mediterránea con carácter propio.'
  },
  {
    id: 6,
    country: 'Suecia',
    city: 'Estocolmo',
    flag: '🇸🇪',
    image: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=800',
    spots: 4,
    duration: '4 meses',
    monthlyGrant: 450,
    rating: 4.6,
    highlights: ['Aurora boreal', 'Diseño nórdico', 'Naturaleza'],
    description: 'Experimenta el estilo de vida escandinavo en una de las ciudades más sostenibles.'
  }
];

const Destinations = () => {
  const [selectedDestination, setSelectedDestination] = useState<typeof destinations[0] | null>(null);
  const [filter, setFilter] = useState<'all' | 'popular' | 'available'>('all');

  const filteredDestinations = destinations.filter(d => {
    if (filter === 'popular') return d.rating >= 4.8;
    if (filter === 'available') return d.spots > 5;
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-12"
          >
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-6">
              <span className="gradient-text">Destinos</span> Disponibles
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Explora los países y ciudades donde puedes vivir tu experiencia Erasmus+
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex justify-center gap-4 mb-12">
            {[
              { key: 'all', label: 'Todos' },
              { key: 'popular', label: '⭐ Más populares' },
              { key: 'available', label: '✅ Con plazas' }
            ].map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as typeof filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === f.key
                    ? 'bg-eu-blue text-white shadow-glow-blue'
                    : 'bg-gray-100 dark:bg-gray-800 text-text-secondary hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Destinations Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedDestination(destination)}
                className="bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento hover:shadow-bento-hover cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.city}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-2xl">{destination.flag}</span>
                    <span className="font-bold">{destination.country}</span>
                  </div>
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-eu-gold text-gray-900 px-2 py-1 rounded-full text-sm font-bold">
                    <Star className="w-4 h-4 fill-current" />
                    {destination.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{destination.city}</h3>
                  <p className="text-text-secondary dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {destination.description}
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                      <Users className="w-4 h-4 mx-auto mb-1 text-eu-blue" />
                      <p className="text-xs text-text-secondary">Plazas</p>
                      <p className="font-bold">{destination.spots}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                      <Clock className="w-4 h-4 mx-auto mb-1 text-neon-cyan" />
                      <p className="text-xs text-text-secondary">Duración</p>
                      <p className="font-bold text-sm">{destination.duration}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                      <Euro className="w-4 h-4 mx-auto mb-1 text-neon-green" />
                      <p className="text-xs text-text-secondary">Beca/mes</p>
                      <p className="font-bold">{destination.monthlyGrant}€</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Modal */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedDestination(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 rounded-bento max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img
                  src={selectedDestination.image}
                  alt={selectedDestination.city}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedDestination(null)}
                  className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <span className="text-5xl">{selectedDestination.flag}</span>
                  <div className="text-white">
                    <h2 className="text-3xl font-black">{selectedDestination.city}</h2>
                    <p className="text-white/80">{selectedDestination.country}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-lg mb-6">{selectedDestination.description}</p>
                
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-eu-blue" />
                  Highlights
                </h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedDestination.highlights.map(h => (
                    <span key={h} className="px-3 py-1 bg-eu-blue/10 text-eu-blue rounded-full text-sm">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-3xl font-black text-eu-blue">{selectedDestination.spots}</p>
                    <p className="text-sm text-text-secondary">Plazas disponibles</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-3xl font-black text-neon-cyan">{selectedDestination.duration}</p>
                    <p className="text-sm text-text-secondary">Duración</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-3xl font-black text-neon-green">{selectedDestination.monthlyGrant}€</p>
                    <p className="text-sm text-text-secondary">Beca mensual</p>
                  </div>
                </div>

                <button className="w-full py-4 bg-gradient-to-r from-eu-blue to-eu-blue-light text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow">
                  Solicitar este destino
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Destinations;
