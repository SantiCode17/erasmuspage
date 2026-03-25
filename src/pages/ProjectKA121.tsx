import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { useCMSStore } from '@/store/cmsStore';

const ProjectKA121 = () => {
  const mobilities = useCMSStore(s => s.mobilities).filter(m => m.project === 'ka121' && m.visible);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-20 sm:pt-24 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-green/10 text-neon-green text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Próximamente · Curso 2026
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
            <span className="gradient-text">Proyecto KA121</span>
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto mb-2">
            Acreditación Erasmus+ KA121 del IES Enrique Tierno Galván de Moncada para el curso 2026, que permitirá movilidades continuas de alumnado y profesorado a lo largo de varios años.
          </p>
          <p className="text-sm font-medium text-neon-green">A partir de 2026</p>
        </motion.div>

        {/* Info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: Calendar, label: 'Inicio previsto', value: '2026', color: 'bg-neon-green' },
            { icon: Users, label: 'Tipo', value: 'Acreditación KA121', color: 'bg-eu-blue' },
            { icon: MapPin, label: 'Centro', value: 'IES Enrique Tierno Galván', color: 'bg-eu-yellow' },
          ].map((item, i) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento">
              <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-4`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm text-text-secondary">{item.label}</p>
              <p className="text-lg font-bold">{item.value}</p>
            </motion.div>
          ))}
        </div>

        {/* About section */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-neon-green/5 to-eu-blue/5 dark:from-neon-green/10 dark:to-eu-blue/10 rounded-bento p-8 md:p-12 mb-16 border border-neon-green/20">
          <h2 className="text-2xl font-black mb-4">¿Qué es KA121?</h2>
          <div className="prose dark:prose-invert max-w-none text-text-secondary dark:text-gray-300 space-y-4">
            <p>
              La acción <strong>KA121</strong> es una acreditación Erasmus+ que permite a los centros educativos realizar movilidades de forma continuada sin necesidad de presentar proyectos individuales cada año. Una vez acreditado, el IES Enrique Tierno Galván podrá enviar alumnado y profesorado a centros europeos de manera regular.
            </p>
            <p>
              Esta acreditación representa un paso adelante en la internacionalización de nuestro centro, consolidando la experiencia adquirida en los proyectos KA122 y facilitando movilidades más frecuentes y variadas.
            </p>
          </div>
        </motion.div>

        {/* Mobilities */}
        <div className="mb-16">
          <h2 className="text-2xl font-black mb-8">Movilidades previstas</h2>
          {mobilities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mobilities.map((m, i) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{m.flag}</span>
                    <div>
                      <h3 className="text-lg font-bold">{m.title}</h3>
                      <p className="text-sm text-text-secondary dark:text-gray-400 mt-1">{m.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-sm text-text-secondary">
                        <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{m.date}</span>
                        <span className="flex items-center gap-1"><Users className="w-4 h-4" />{m.participants} participantes</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-bento shadow-bento">
              <Sparkles className="w-12 h-12 text-neon-green/40 mx-auto mb-4" />
              <h3 className="font-bold text-lg mb-2">Próximamente</h3>
              <p className="text-text-secondary max-w-md mx-auto">
                Las movilidades del proyecto KA121 se publicarán cuando se confirme la acreditación. Mantente al tanto a través del blog y las redes del centro.
              </p>
            </div>
          )}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center bg-gradient-to-r from-eu-blue to-neon-green rounded-bento p-8 md:p-12 text-white">
          <h2 className="text-2xl md:text-3xl font-black mb-4">¿Quieres estar al día?</h2>
          <p className="text-white/80 mb-6 max-w-lg mx-auto">Consulta nuestro blog para las últimas novedades sobre el proyecto KA121.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-eu-blue font-bold rounded-xl hover:shadow-lg transition-shadow">
            Ir al Blog <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectKA121;
