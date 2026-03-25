import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Euro, MapPin, Calendar, PiggyBank, TrendingUp, Info } from 'lucide-react';

const countries = [
  { name: 'Dinamarca, Finlandia, Islandia, Irlanda, Liechtenstein, Luxemburgo, Noruega, Suecia', group: 1, monthly: 420 },
  { name: 'Alemania, Austria, Bélgica, Chipre, Francia, Grecia, Italia, Malta, Países Bajos, Portugal, España', group: 2, monthly: 350 },
  { name: 'Bulgaria, Croacia, República Checa, Estonia, Hungría, Letonia, Lituania, Macedonia del Norte, Polonia, Rumania, Serbia, Eslovaquia, Eslovenia, Turquía', group: 3, monthly: 280 }
];

const Tools = () => {
  const [selectedCountry, setSelectedCountry] = useState(1);
  const [duration, setDuration] = useState(3);
  const [hasSpecialNeeds, setHasSpecialNeeds] = useState(false);
  const [isFirstGeneration, setIsFirstGeneration] = useState(false);
  
  const baseGrant = countries[selectedCountry].monthly;
  const specialNeedsBonus = hasSpecialNeeds ? 250 : 0;
  const firstGenBonus = isFirstGeneration ? 50 : 0;
  const totalMonthly = baseGrant + specialNeedsBonus + firstGenBonus;
  const totalGrant = totalMonthly * duration;
  const travelGrant = selectedCountry === 0 ? 275 : selectedCountry === 1 ? 180 : 180;
  const grandTotal = totalGrant + travelGrant;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 sm:pt-24 min-h-screen"
    >
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-neon-green/10 text-neon-green rounded-full text-sm font-medium mb-6">
              <Calculator className="w-4 h-4" />
              Calculadora Oficial Erasmus+ 2024
            </div>
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-4">
              <span className="gradient-text">Calculadora</span> de Becas
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Calcula cuánto dinero recibirás en tu experiencia Erasmus+. Datos oficiales actualizados.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-8">
            {/* Calculator Form */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-bento p-8 shadow-bento"
            >
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-eu-blue" />
                Configura tu estancia
              </h2>

              {/* Country Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">País de destino</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(Number(e.target.value))}
                  className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue focus:border-transparent"
                >
                  {countries.map((country, index) => (
                    <option key={index} value={index}>
                      Grupo {country.group}: {country.name.substring(0, 50)}...
                    </option>
                  ))}
                </select>
                <p className="text-xs text-text-secondary mt-2 flex items-center gap-1">
                  <Info className="w-3 h-3" />
                  Los países se agrupan según coste de vida
                </p>
              </div>

              {/* Duration */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Duración (meses)
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="2"
                    max="12"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-eu-blue"
                  />
                  <span className="w-16 text-center text-2xl font-bold text-eu-blue">{duration}</span>
                </div>
              </div>

              {/* Bonuses */}
              <div className="space-y-4">
                <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <input
                    type="checkbox"
                    checked={hasSpecialNeeds}
                    onChange={(e) => setHasSpecialNeeds(e.target.checked)}
                    className="w-5 h-5 accent-eu-blue"
                  />
                  <div>
                    <p className="font-medium">Necesidades especiales</p>
                    <p className="text-sm text-text-secondary">+250€/mes adicionales</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <input
                    type="checkbox"
                    checked={isFirstGeneration}
                    onChange={(e) => setIsFirstGeneration(e.target.checked)}
                    className="w-5 h-5 accent-eu-blue"
                  />
                  <div>
                    <p className="font-medium">Primera generación universitaria</p>
                    <p className="text-sm text-text-secondary">+50€/mes adicionales</p>
                  </div>
                </label>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* Total Card */}
              <div className="bg-gradient-to-br from-eu-blue to-eu-blue-dark rounded-bento p-8 text-white shadow-glow-blue">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/70">Total de tu beca</span>
                  <PiggyBank className="w-8 h-8 text-eu-gold" />
                </div>
                <motion.p
                  key={grandTotal}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="text-5xl md:text-6xl font-black mb-2"
                >
                  {grandTotal.toLocaleString()}€
                </motion.p>
                <p className="text-white/70">Para {duration} meses de estancia</p>
              </div>

              {/* Breakdown */}
              <div className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-neon-green" />
                  Desglose de tu beca
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                    <span className="text-text-secondary">Beca mensual base</span>
                    <span className="font-bold">{baseGrant}€/mes</span>
                  </div>
                  {hasSpecialNeeds && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                      <span className="text-text-secondary">Complemento necesidades especiales</span>
                      <span className="font-bold text-neon-green">+{specialNeedsBonus}€/mes</span>
                    </div>
                  )}
                  {isFirstGeneration && (
                    <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                      <span className="text-text-secondary">Complemento primera generación</span>
                      <span className="font-bold text-neon-green">+{firstGenBonus}€/mes</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                    <span className="text-text-secondary">Total mensual</span>
                    <span className="font-bold text-eu-blue">{totalMonthly}€/mes</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800">
                    <span className="text-text-secondary">Estancia ({duration} meses)</span>
                    <span className="font-bold">{totalGrant.toLocaleString()}€</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-text-secondary">Ayuda de viaje (ida y vuelta)</span>
                    <span className="font-bold">{travelGrant}€</span>
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-eu-gold/10 border border-eu-gold/30 rounded-xl p-4">
                <p className="text-sm text-eu-gold-dark flex items-start gap-2">
                  <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  Las cantidades son orientativas basadas en las tablas oficiales Erasmus+ 2024. 
                  El importe final dependerá de la convocatoria y disponibilidad presupuestaria.
                </p>
              </div>

              <button className="w-full py-4 bg-gradient-to-r from-neon-pink to-neon-magenta text-white font-bold rounded-xl hover:shadow-glow-pink transition-shadow flex items-center justify-center gap-2">
                <Euro className="w-5 h-5" />
                Solicitar esta beca
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Tools;
