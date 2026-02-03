import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  Clock, 
  FileText, 
  Users, 
  Plane,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Requisitos',
    description: 'Verifica que cumples los requisitos básicos para participar',
    icon: CheckCircle,
    color: 'from-neon-green to-neon-blue',
    details: [
      'Estar matriculado en ESO o Bachillerato',
      'Tener entre 14 y 18 años',
      'Expediente académico satisfactorio',
      'Nivel básico de inglés (B1 recomendado)',
      'Motivación y compromiso',
    ],
  },
  {
    number: 2,
    title: 'Solicitud',
    description: 'Completa el formulario online y sube los documentos',
    icon: FileText,
    color: 'from-eu-blue to-eu-blue-light',
    details: [
      'Rellenar formulario de solicitud',
      'Carta de motivación (500 palabras)',
      'Copia del DNI/NIE',
      'Boletín de notas actualizado',
      'Autorización parental (si menor de edad)',
    ],
  },
  {
    number: 3,
    title: 'Selección',
    description: 'Tu solicitud será evaluada por el comité de selección',
    icon: Users,
    color: 'from-cyber-pink to-neon-purple',
    details: [
      'Evaluación del expediente académico',
      'Valoración de la carta de motivación',
      'Entrevista personal (si procede)',
      'Publicación de seleccionados',
      'Lista de espera disponible',
    ],
  },
  {
    number: 4,
    title: 'Preparación',
    description: 'Prepárate para tu aventura con sesiones formativas',
    icon: Clock,
    color: 'from-sunset-orange to-sunset-yellow',
    details: [
      'Sesión informativa obligatoria',
      'Taller de preparación cultural',
      'Gestión de documentación de viaje',
      'Tramitación de seguros',
      'Conexión con el centro de acogida',
    ],
  },
  {
    number: 5,
    title: '¡Viaje!',
    description: 'Comienza tu experiencia Erasmus+ en Europa',
    icon: Plane,
    color: 'from-eu-yellow to-cyber-pink',
    details: [
      'Llegada al destino',
      'Bienvenida en el centro de acogida',
      'Inmersión cultural y educativa',
      'Actividades y proyectos',
      'Certificación Europass al finalizar',
    ],
  },
];

const StudentGuide = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24"
    >
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-eu-blue/5 to-transparent dark:from-eu-blue/10">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-eu-blue/10 dark:bg-neon-green/10 text-eu-blue dark:text-neon-green text-sm font-medium mb-4">
              Guía del Estudiante
            </span>
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-6">
              Tu camino hacia{' '}
              <span className="gradient-text">Erasmus+</span>
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 mb-8">
              Todo lo que necesitas saber para participar en el programa Erasmus+. 
              Sigue estos 5 pasos y prepárate para la aventura de tu vida.
            </p>
            <Link to="/solicitud" className="btn-primary">
              Comenzar Solicitud <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-eu-blue via-cyber-pink to-eu-yellow transform -translate-x-1/2" />

            {/* Steps */}
            <div className="space-y-16 lg:space-y-24">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1">
                    <div className="bento-card p-8">
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${step.color} text-white text-sm font-medium mb-4`}>
                        Paso {step.number}
                      </div>
                      <h3 className="text-2xl font-bold text-text-primary dark:text-white mb-3">
                        {step.title}
                      </h3>
                      <p className="text-text-secondary dark:text-gray-400 mb-6">
                        {step.description}
                      </p>
                      <ul className="space-y-3">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                            <span className="text-text-secondary dark:text-gray-400">
                              {detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="flex-shrink-0 order-first lg:order-none">
                    <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}>
                      <step.icon className="w-10 h-10" />
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Important Info */}
      <section className="py-16 bg-eu-yellow/10 dark:bg-eu-yellow/5">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-start gap-4 p-6 bg-white dark:bg-dark-card rounded-bento">
              <AlertCircle className="w-8 h-8 text-eu-yellow flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-text-primary dark:text-white mb-2">
                  Información Importante
                </h3>
                <p className="text-text-secondary dark:text-gray-400 mb-4">
                  Las plazas son limitadas y se asignan por orden de solicitud y méritos. 
                  Te recomendamos iniciar el proceso cuanto antes.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-cyber-pink" />
                    <span>Plazo: 15 Nov 2025</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-neon-green" />
                    <span>24 plazas disponibles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-h2-mobile md:text-h2-desktop font-bold mb-6">
              ¿Listo para dar el paso?
            </h2>
            <p className="text-text-secondary dark:text-gray-400 mb-8">
              No esperes más. Comienza tu solicitud ahora y acércate a vivir 
              la experiencia Erasmus+.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/solicitud" className="btn-primary">
                Iniciar Solicitud
              </Link>
              <Link to="/herramientas" className="btn-secondary">
                Calcular mi Beca
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default StudentGuide;
