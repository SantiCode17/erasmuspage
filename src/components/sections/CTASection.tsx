import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-eu" />
      
      {/* Animated shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-eu-yellow/20 blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Convocatoria Erasmus+ 2025-2026
          </motion.div>

          {/* Headline */}
          <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
            Tu aventura europea
            <br />
            <span className="text-eu-yellow">comienza hoy</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Descubre nuestras movilidades Erasmus+ y vive una experiencia
            educativa internacional. Consulta los destinos disponibles y los
            requisitos para participar.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link
              to="/solicitud"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-white text-eu-blue font-bold rounded-button hover:bg-eu-yellow hover:text-eu-blue transition-colors shadow-lg hover:shadow-xl text-sm sm:text-base"
            >
              Solicitar Plaza Ahora
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              to="/guia-estudiante"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-transparent border-2 border-white text-white font-bold rounded-button hover:bg-white/10 transition-colors text-sm sm:text-base"
            >
              Más Información
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <p className="text-white/60 text-sm mb-4">
              Financiado por la Unión Europea
            </p>
            <div className="flex items-center justify-center gap-8">
              <div className="text-4xl">🇪🇺</div>
              <div className="h-8 w-px bg-white/20" />
              <div className="text-left">
                <div className="font-bold">Erasmus+</div>
                <div className="text-sm text-white/60">Programa Oficial UE</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
