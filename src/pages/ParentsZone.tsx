import { motion } from 'framer-motion';
import { 
  Shield, Heart, Phone, FileText, AlertTriangle, 
  CheckCircle, HelpCircle, Mail, MapPin, Clock, Euro
} from 'lucide-react';

const faqs = [
  {
    question: '¿Es seguro que mi hijo/a viaje solo/a?',
    answer: 'Absolutamente. El programa Erasmus+ tiene más de 35 años de experiencia. Los estudiantes cuentan con coordinadores en origen y destino, seguro médico europeo, y un protocolo de emergencias 24/7. Además, están alojados en familias o residencias previamente verificadas.'
  },
  {
    question: '¿Cuánto dinero necesitará mi hijo/a?',
    answer: 'La beca Erasmus+ cubre la mayor parte de los gastos (entre 280€-420€/mes según destino). Recomendamos un complemento familiar de 200-300€/mes adicionales para actividades extra, pero muchos estudiantes gestionan bien solo con la beca.'
  },
  {
    question: '¿Qué pasa si se pone enfermo/a?',
    answer: 'Todos los participantes tienen la Tarjeta Sanitaria Europea que cubre atención médica en toda la UE. Además, el programa incluye un seguro adicional. El coordinador local está disponible para acompañar al estudiante si es necesario.'
  },
  {
    question: '¿Perderá clases en su instituto?',
    answer: 'No. El periodo en el extranjero es parte oficial del curso académico. Las notas obtenidas en el centro de destino se convalidan automáticamente. Es una experiencia educativa completa, no unas vacaciones.'
  },
  {
    question: '¿Cómo me comunico con mi hijo/a?',
    answer: 'Con las tecnologías actuales, la comunicación es constante: WhatsApp, videollamadas, etc. Además, recibiréis informes periódicos del coordinador. Muchos padres dicen que hablan MÁS con sus hijos durante el Erasmus.'
  }
];

const ParentsZone = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 sm:pt-24 min-h-screen"
    >
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-eu-blue/5 to-eu-gold/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-eu-blue/10 text-eu-blue rounded-full text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              Para las familias
            </div>
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-6">
              <span className="gradient-text">Zona de Padres</span>
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 mb-8">
              Entendemos vuestras preocupaciones. Aquí encontraréis toda la información 
              para acompañar a vuestros hijos en esta aventura con tranquilidad.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-eu-blue text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow">
                <Phone className="w-5 h-5" />
                Contactar coordinador
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <FileText className="w-5 h-5" />
                Descargar guía completa
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">
              <Shield className="w-8 h-8 inline mr-2 text-neon-green" />
              Seguridad Garantizada
            </h2>
            <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              El programa Erasmus+ es el programa de movilidad más seguro y estructurado del mundo
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, title: 'Alojamiento Verificado', desc: 'Familias y residencias previamente evaluadas' },
              { icon: Phone, title: 'Contacto 24/7', desc: 'Línea de emergencias siempre disponible' },
              { icon: Shield, title: 'Seguro Completo', desc: 'Cobertura médica y de responsabilidad civil' },
              { icon: CheckCircle, title: '35+ Años de Éxito', desc: 'Millones de estudiantes satisfechos' }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 p-6 rounded-bento shadow-bento text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-neon-green/10 rounded-2xl flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-neon-green" />
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary dark:text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-12"
          >
            ¿Qué incluye el programa?
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Euro, title: 'Beca mensual', desc: '280€-420€/mes según destino' },
              { icon: MapPin, title: 'Viaje ida y vuelta', desc: 'Ayuda de 180€-275€ para transporte' },
              { icon: Shield, title: 'Seguro médico', desc: 'Tarjeta Sanitaria Europea + seguro extra' },
              { icon: CheckCircle, title: 'Alojamiento', desc: 'Gestionado por el centro de destino' },
              { icon: Phone, title: 'Coordinación', desc: 'Tutor en origen y destino' },
              { icon: FileText, title: 'Certificación', desc: 'Documento Europass de movilidad' }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl"
              >
                <div className="w-12 h-12 bg-eu-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-eu-blue" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">{item.title}</h3>
                  <p className="text-sm text-text-secondary dark:text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">
              <HelpCircle className="w-8 h-8 inline mr-2 text-eu-blue" />
              Preguntas Frecuentes
            </h2>
            <p className="text-text-secondary dark:text-gray-400">
              Las dudas más comunes de otros padres
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.details
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white dark:bg-gray-900 rounded-bento shadow-bento overflow-hidden"
              >
                <summary className="p-6 cursor-pointer flex items-center justify-between font-bold hover:text-eu-blue transition-colors">
                  {faq.question}
                  <span className="text-2xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-6 pb-6 text-text-secondary dark:text-gray-400">
                  {faq.answer}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-br from-eu-blue to-eu-blue-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <AlertTriangle className="w-12 h-12 mx-auto mb-6 text-eu-gold" />
            <h2 className="text-3xl font-bold mb-4">
              ¿Tenéis más preguntas?
            </h2>
            <p className="text-white/80 mb-8">
              Nuestro equipo de coordinación está disponible para resolver cualquier duda. 
              No dejéis que las preocupaciones os impidan dar esta oportunidad a vuestros hijos.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="mailto:erasmus@instituto.edu"
                className="flex items-center gap-2 px-6 py-3 bg-white text-eu-blue font-bold rounded-xl hover:shadow-lg transition-shadow"
              >
                <Mail className="w-5 h-5" />
                erasmus@instituto.edu
              </a>
              <a
                href="tel:+34912345678"
                className="flex items-center gap-2 px-6 py-3 bg-eu-gold text-gray-900 font-bold rounded-xl hover:shadow-lg transition-shadow"
              >
                <Phone className="w-5 h-5" />
                +34 912 345 678
              </a>
            </div>
            <p className="text-sm text-white/60 mt-6 flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              Horario de atención: Lunes a Viernes, 9:00 - 14:00
            </p>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default ParentsZone;
