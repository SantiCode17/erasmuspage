import { motion } from 'framer-motion';
import { 
  Download, FileText, ClipboardList, Award, Users, Globe2, 
  BookOpen, Lightbulb, CheckCircle, ArrowRight, Star,
  GraduationCap, Target, BarChart3, Shield
} from 'lucide-react';
import { Link } from 'react-router-dom';

const baremoSections = [
  {
    title: 'Comisión Erasmus+ y recepción de visitas internacionales',
    maxPoints: 25,
    icon: Globe2,
    color: 'from-eu-blue to-eu-blue-light',
    description: 'Bloque prioritario. Se premia la implicación del profesorado cuando el centro recibe profesorado o alumnado visitante.',
    items: [
      { merit: 'Coordinación Erasmus+ del centro (actual o reciente, con funciones acreditadas)', points: '25 puntos' },
      { merit: 'Colaboración activa en la Comisión Erasmus+ (organización, seguimiento, recepción y acompañamiento de visitas internacionales, difusión)', points: 'Hasta 20 puntos' },
    ]
  },
  {
    title: 'Transformación del centro',
    maxPoints: 15,
    icon: Lightbulb,
    color: 'from-neon-green to-neon-blue',
    description: 'Participación en actuaciones vinculadas a inclusión, digitalización, sostenibilidad y docencia CLIL.',
    items: [
      { merit: 'Inclusión y convivencia', points: 'Hasta 5 puntos' },
      { merit: 'Transformación digital', points: 'Hasta 5 puntos' },
      { merit: 'Medioambiente y sostenibilidad', points: 'Hasta 5 puntos' },
      { merit: 'Docencia CLIL / programas plurilingües', points: 'Hasta 5 puntos' },
    ]
  },
  {
    title: 'Internacionalización y proyectos internacionales',
    maxPoints: 10,
    icon: Users,
    color: 'from-cyber-pink to-neon-purple',
    description: 'Participación activa en proyectos internacionales del centro.',
    items: [
      { merit: 'Participación activa en proyectos internacionales (intercambios, redes, colaboraciones con socios extranjeros)', points: 'Hasta 10 puntos' },
    ]
  },
  {
    title: 'eTwinning y cooperación educativa digital europea',
    maxPoints: 10,
    icon: BookOpen,
    color: 'from-sunset-orange to-sunset-yellow',
    description: 'Proyectos eTwinning, sellos de calidad y formación acreditada.',
    items: [
      { merit: 'Sellos de Calidad eTwinning (nacionales y/o europeos)', points: 'Hasta 4 puntos' },
      { merit: 'Participación activa en proyectos eTwinning', points: 'Hasta 3 puntos' },
      { merit: 'Formación eTwinning acreditada', points: 'Hasta 3 puntos' },
    ]
  },
  {
    title: 'Vinculación y estabilidad en el centro',
    maxPoints: 10,
    icon: Shield,
    color: 'from-eu-yellow to-sunset-orange',
    description: 'Se valora la continuidad y compromiso con el centro educativo.',
    items: [
      { merit: 'Profesorado definitivo en el centro', points: '6 puntos' },
      { merit: 'Antigüedad en el centro (máx. 5 años, 1 punto por año)', points: 'Hasta 5 puntos' },
    ]
  },
  {
    title: 'Competencia lingüística funcional y mejora',
    maxPoints: 5,
    icon: GraduationCap,
    color: 'from-neon-blue to-eu-blue',
    description: 'Nivel funcional del idioma para la movilidad y formación reciente.',
    items: [
      { merit: 'Competencia lingüística funcional para la movilidad', points: 'Hasta 4 puntos' },
      { merit: 'Formación lingüística reciente (≤ 3 años)', points: '1 punto' },
    ]
  },
  {
    title: 'Calidad de la propuesta individual y transferencia',
    maxPoints: 5,
    icon: Target,
    color: 'from-neon-purple to-cyber-pink',
    description: 'Calidad de la propuesta de job shadowing y compromiso de transferencia.',
    items: [
      { merit: 'Calidad y coherencia de la propuesta de job shadowing', points: '3 puntos' },
      { merit: 'Compromiso de transferencia y difusión en el centro', points: '2 puntos' },
    ]
  },
];

const questionnaireStructure = [
  { section: '1. Datos generales del solicitante', description: 'Nombre, DNI, departamento, situación administrativa, antigüedad' },
  { section: '2. Implicación en Erasmus+ y recepción de visitas', description: 'Coordinación, Comisión Erasmus+, tareas realizadas' },
  { section: '3. Contribución a la transformación del centro', description: 'Inclusión, digitalización, sostenibilidad, docencia CLIL' },
  { section: '4. Internacionalización y proyectos internacionales', description: 'Participación en proyectos internacionales' },
  { section: '5. eTwinning y cooperación educativa digital', description: 'Proyectos, sellos de calidad, formación' },
  { section: '6. Competencia lingüística', description: 'Idioma, nivel, formación reciente' },
  { section: '7. Motivación para la movilidad', description: 'Autoevaluación y respuesta abierta (200-300 palabras)' },
  { section: '8. Propuesta de Job Shadowing y transferencia', description: 'Centro de acogida, aspectos a observar, compromiso de difusión' },
  { section: '9. Declaración final', description: 'Declaración de veracidad y firma' },
];

const JobShadowing = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 sm:pt-24 min-h-screen"
    >
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-eu-blue/5 via-transparent to-neon-green/5 dark:from-eu-blue/10 dark:to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-eu-blue/10 text-eu-blue rounded-full text-sm font-bold mb-6">
              <GraduationCap className="w-4 h-4" />
              Para docentes · Job Shadowing
            </div>
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-6">
              <span className="gradient-text">Job Shadowing</span> Erasmus+
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Movilidades de observación profesional para docentes. Impulsa la internacionalización 
              real del centro y refuerza sus líneas estratégicas mediante el aprendizaje compartido 
              con centros europeos.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/media/docs/cuestionario-solicitud-job-shadowing.docx"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-eu-blue text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow"
              >
                <Download className="w-5 h-5" />
                Descargar Cuestionario
              </a>
              <a
                href="/media/docs/baremo-erasmus-job-shadowing.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <FileText className="w-5 h-5" />
                Ver Baremo Completo (PDF)
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is Job Shadowing */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 mb-16"
            >
              <div className="bg-white dark:bg-gray-900 rounded-bento p-8 shadow-bento">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-eu-blue to-eu-blue-light flex items-center justify-center mb-6">
                  <Globe2 className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">¿Qué es el Job Shadowing?</h3>
                <p className="text-text-secondary dark:text-gray-400">
                  Es una movilidad de observación profesional donde el profesorado visita un centro 
                  educativo europeo para aprender de sus prácticas, metodologías y sistemas educativos. 
                  Se trata de aprendizaje compartido e internacionalización real.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-900 rounded-bento p-8 shadow-bento">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-green to-neon-blue flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Objetivo del baremo</h3>
                <p className="text-text-secondary dark:text-gray-400">
                  La valoración de méritos se alinea con las prioridades del programa Erasmus+ y prioriza 
                  la implicación efectiva del profesorado en la vida internacional del centro, especialmente 
                  en la recepción de visitas y la transferencia de lo aprendido.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Baremo de Selección */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <BarChart3 className="w-8 h-8 inline mr-2 text-eu-blue" />
              Baremo de Selección
            </h2>
            <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Sistema de puntuación con un máximo de <strong className="text-eu-blue">100 puntos</strong>. 
              Conoce los criterios para la selección del profesorado participante.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {baremoSections.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-gray-900 rounded-bento shadow-bento overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center flex-shrink-0`}>
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-lg font-bold">{section.title}</h3>
                        <span className="px-3 py-1 bg-eu-blue/10 text-eu-blue font-bold text-sm rounded-full">
                          {section.maxPoints} pts
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary dark:text-gray-400">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(section.maxPoints / 100) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className={`h-full bg-gradient-to-r ${section.color} rounded-full`}
                      />
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-2">
                    {section.items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm">
                        <span className="flex items-center gap-2 flex-1">
                          <CheckCircle className="w-4 h-4 text-neon-green flex-shrink-0" />
                          {item.merit}
                        </span>
                        <span className="font-bold text-eu-blue ml-4 whitespace-nowrap">{item.points}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Desempate */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-eu-yellow/10 border border-eu-yellow/30 rounded-bento p-6"
            >
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-eu-yellow" />
                Cláusula de desempate
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-sm text-text-secondary dark:text-gray-400">
                <li>Menor número de movilidades Erasmus+ realizadas con anterioridad</li>
                <li>Mayor puntuación en el bloque de Comisión Erasmus+ y recepción de visitas internacionales</li>
                <li>Mayor puntuación en el bloque de calidad de la propuesta y transferencia</li>
                <li>Sorteo público, si persistiera el empate</li>
              </ol>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cuestionario de Solicitud */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <ClipboardList className="w-8 h-8 inline mr-2 text-cyber-pink" />
              Cuestionario de Solicitud
            </h2>
            <p className="text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Estructura del formulario que deberás cumplimentar para solicitar tu movilidad Job Shadowing
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {questionnaireStructure.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-4 p-5 bg-white dark:bg-gray-900 rounded-bento shadow-bento"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-pink to-neon-purple flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.section}</h4>
                    <p className="text-sm text-text-secondary dark:text-gray-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Download Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="/media/docs/cuestionario-solicitud-job-shadowing.docx"
                download
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-eu-blue text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow"
              >
                <Download className="w-5 h-5" />
                Descargar Cuestionario (DOCX)
              </a>
              <a
                href="/media/docs/baremo-erasmus-job-shadowing.pdf"
                download
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white dark:bg-gray-800 border-2 border-eu-blue text-eu-blue font-bold rounded-xl hover:bg-eu-blue/5 transition-colors"
              >
                <FileText className="w-5 h-5" />
                Descargar Baremo (PDF)
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-eu text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Star className="w-12 h-12 mx-auto mb-4 text-eu-yellow" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿Listo para tu movilidad Job Shadowing?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Descarga el cuestionario, revisa el baremo y prepara tu solicitud. 
              La internacionalización del centro comienza con cada docente.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/media/docs/cuestionario-solicitud-job-shadowing.docx"
                download
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-eu-blue font-bold rounded-xl hover:bg-eu-yellow transition-colors"
              >
                Descargar Cuestionario
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                to="/profesores"
                className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-colors"
              >
                Panel de Profesores
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default JobShadowing;
