import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users, MapPin, Play, FileText, ArrowRight } from 'lucide-react';
import { useCMSStore } from '@/store/cmsStore';

const ProjectKA122 = () => {
  const mobilities = useCMSStore(s => s.mobilities).filter(m => m.project === 'ka122' && m.visible);
  const documents = useCMSStore(s => s.documents).filter(d => d.visible);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-20 sm:pt-24 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-eu-blue/10 dark:bg-neon-green/10 text-eu-blue dark:text-neon-green text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            Proyecto KA122-SCH · Erasmus+
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
            <span className="gradient-text">Democralfa</span>
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto mb-2">
            Proyecto KA122-SCH del IES Enrique Tierno Galván de Moncada dentro del programa Erasmus+, centrado en la participación democrática, la ciudadanía activa y el intercambio cultural europeo.
          </p>
          <p className="text-sm font-medium text-eu-blue dark:text-neon-green">Curso 2025/2026</p>
        </motion.div>

        {/* Info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: Calendar, label: 'Curso', value: '2025/2026', color: 'bg-eu-blue' },
            { icon: Users, label: 'Tipo', value: 'Movilidad en grupo', color: 'bg-neon-green' },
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
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-eu-blue/5 to-eu-yellow/5 dark:from-eu-blue/10 dark:to-eu-yellow/10 rounded-bento p-8 md:p-12 mb-16 border border-eu-blue/10">
          <h2 className="text-2xl font-black mb-4">Sobre el proyecto Democralfa</h2>
          <div className="prose dark:prose-invert max-w-none text-text-secondary dark:text-gray-300 space-y-4">
            <p>
              El proyecto <strong>Democralfa</strong> (KA122-SCH) busca fortalecer los valores democráticos y la ciudadanía activa entre el alumnado del IES Enrique Tierno Galván de Moncada. A través de movilidades en grupo a países europeos, los estudiantes trabajan con centros educativos socios en talleres colaborativos, debates interculturales y actividades comunitarias.
            </p>
            <p>
              Este proyecto promueve la alfabetización democrática, la participación activa, la inclusión social y el respeto a la diversidad cultural dentro del marco del programa Erasmus+ de la Unión Europea.
            </p>
          </div>
        </motion.div>

        {/* Mobilities */}
        <div className="mb-16">
          <h2 className="text-2xl font-black mb-8">Movilidades del Proyecto</h2>
          {mobilities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mobilities.map((m, i) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento group">
                  {m.image && (
                    <div className="relative aspect-video">
                      <img src={m.image} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {m.videoUrl && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                          <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center"><Play className="w-6 h-6 text-eu-blue fill-current ml-1" /></div>
                        </div>
                      )}
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-eu-blue text-white text-xs font-bold rounded-full">{m.flag} {m.country}</span>
                      </div>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{m.title}</h3>
                    <p className="text-text-secondary dark:text-gray-400 text-sm mb-4">{m.description}</p>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{m.date}</span>
                      <span className="flex items-center gap-1"><Users className="w-4 h-4" />{m.participants} participantes</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{m.duration}</span>
                    </div>
                    {m.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {m.tags.map(tag => <span key={tag} className="px-2 py-1 bg-eu-blue/10 dark:bg-eu-blue/20 text-eu-blue dark:text-blue-300 text-xs rounded-full">{tag}</span>)}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-bento shadow-bento">
              <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-text-secondary">Las movilidades del proyecto KA122-SCH se publicarán próximamente.</p>
            </div>
          )}
        </div>

        {/* Documents */}
        {documents.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-black mb-8">Documentación</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {documents.map(d => (
                <a key={d.id} href={d.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md hover:border-eu-blue/30 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-eu-blue/10 flex items-center justify-center flex-shrink-0"><FileText className="w-5 h-5 text-eu-blue" /></div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm truncate">{d.name}</p>
                    <p className="text-xs text-text-secondary">{d.type} · {d.size}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center bg-gradient-to-r from-eu-blue to-eu-blue-dark rounded-bento p-8 md:p-12 text-white">
          <h2 className="text-2xl md:text-3xl font-black mb-4">¿Quieres participar?</h2>
          <p className="text-white/80 mb-6 max-w-lg mx-auto">Infórmate sobre cómo participar en las movilidades del proyecto Democralfa.</p>
          <Link to="/solicitud" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-eu-blue font-bold rounded-xl hover:shadow-lg transition-shadow">
            Solicitar plaza <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProjectKA122;
