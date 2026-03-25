import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, Download, Search, Folder, ChevronDown, 
  ExternalLink, Book, Link2
} from 'lucide-react';
import { useCMSStore } from '@/store/cmsStore';



const faqs = [
  {
    question: '¿Quién puede participar en Erasmus+?',
    answer: 'Estudiantes de 3º y 4º de ESO, Bachillerato y FP del centro, con buen expediente académico, nivel básico del idioma del país de destino y motivación demostrable.'
  },
  {
    question: '¿Cuánto dura la estancia?',
    answer: 'Entre 2 y 12 meses, dependiendo del programa y la convocatoria. Lo más habitual en secundaria son estancias de 2-3 meses.'
  },
  {
    question: '¿Cuánto dinero recibiré?',
    answer: 'La beca varía según el país de destino (280€-420€/mes) más una ayuda de viaje (180€-275€). Usa nuestra calculadora para ver tu caso específico.'
  },
  {
    question: '¿Qué pasa con mis estudios?',
    answer: 'El periodo en el extranjero es parte oficial de tu curso. Las asignaturas cursadas y notas obtenidas se convalidan automáticamente.'
  },
  {
    question: '¿Puedo elegir el país?',
    answer: 'Puedes indicar preferencias, pero la asignación final depende de la disponibilidad de plazas, tu perfil y las instituciones asociadas.'
  },
  {
    question: '¿Qué nivel de idioma necesito?',
    answer: 'Generalmente se requiere un nivel A2-B1 del idioma del país. El programa incluye cursos de preparación lingüística online gratuitos.'
  },
  {
    question: '¿Están cubiertas las emergencias médicas?',
    answer: 'Sí. Tienes la Tarjeta Sanitaria Europea + un seguro adicional del programa. También hay línea de emergencias 24/7.'
  },
  {
    question: '¿Puedo hacer Erasmus+ más de una vez?',
    answer: 'Sí, pero con límites. Puedes acumular hasta 12 meses de movilidad por ciclo educativo (secundaria, bachillerato, FP).'
  }
];

const links = [
  { name: 'Comisión Europea - Erasmus+', url: 'https://erasmus-plus.ec.europa.eu/', icon: ExternalLink },
  { name: 'SEPIE - Servicio Español', url: 'https://www.sepie.es/', icon: ExternalLink },
  { name: 'OLS - Apoyo Lingüístico Online', url: 'https://academy.europa.eu/local/euacademy/pages/ols/index.php', icon: ExternalLink },
  { name: 'Europass', url: 'https://europa.eu/europass/', icon: ExternalLink }
];

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const cmsDocuments = useCMSStore((s) => s.documents).filter((d) => d.visible);

  // Group documents by category dynamically
  const documentsByCategory = cmsDocuments.reduce<Record<string, typeof cmsDocuments>>((acc, doc) => {
    const cat = doc.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(doc);
    return acc;
  }, {});

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 sm:pt-24 min-h-screen"
    >
      <section className="py-10 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-12"
          >
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-4">
              <span className="gradient-text">Recursos</span> y FAQ
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Todo lo que necesitas saber y descargar en un solo lugar
            </p>
          </motion.div>

          {/* Search */}
          <div className="max-w-xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Buscar en preguntas frecuentes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 focus:ring-2 focus:ring-eu-blue focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Documents Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Folder className="w-6 h-6 text-eu-blue" />
                Documentos
              </h2>

              <div className="space-y-6">
                {Object.entries(documentsByCategory).map(([category, docs]) => (
                  <div key={category} className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento">
                    <h3 className="font-bold mb-4 text-text-secondary">{category}</h3>
                    <div className="space-y-3">
                      {docs.map((doc) => (
                        <a
                          key={doc.id}
                          href={doc.href}
                          download={doc.type !== 'MP4'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-eu-blue" />
                            <div>
                              <p className="font-medium text-sm">{doc.name}</p>
                              <p className="text-xs text-text-secondary">{doc.type} • {doc.size}</p>
                            </div>
                          </div>
                          <Download className="w-4 h-4 text-text-secondary group-hover:text-eu-blue transition-colors" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}

                {Object.keys(documentsByCategory).length === 0 && (
                  <div className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento text-center text-text-secondary">
                    <Folder className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No hay documentos disponibles aún.</p>
                  </div>
                )}

                {/* External Links */}
                <div className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento">
                  <h3 className="font-bold mb-4 text-text-secondary flex items-center gap-2">
                    <Link2 className="w-5 h-5" />
                    Enlaces útiles
                  </h3>
                  <div className="space-y-2">
                    {links.map((link) => (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-eu-blue hover:text-white transition-colors group"
                      >
                        <span className="text-sm font-medium">{link.name}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* FAQ Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Book className="w-6 h-6 text-neon-pink" />
                Preguntas Frecuentes
              </h2>

              <div className="space-y-3">
                {filteredFaqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white dark:bg-gray-900 rounded-bento shadow-bento overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full p-6 flex items-center justify-between text-left font-bold hover:text-eu-blue transition-colors"
                    >
                      <span className="pr-4">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 flex-shrink-0 transition-transform ${
                          openFaq === index ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-text-secondary dark:text-gray-400">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                {filteredFaqs.length === 0 && (
                  <div className="text-center py-12 text-text-secondary">
                    <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No se encontraron resultados para "{searchTerm}"</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Resources;
