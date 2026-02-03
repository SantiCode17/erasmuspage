import { motion } from 'framer-motion';

const Experiences = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-6 text-center">
            <span className="gradient-text">Experiencias</span> Erasmus+
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-400 text-center max-w-2xl mx-auto mb-12">
            Descubre las historias de estudiantes que ya han vivido la experiencia Erasmus+
          </p>
          
          {/* Social Wall Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square rounded-bento overflow-hidden relative group cursor-pointer"
              >
                <img
                  src={`https://picsum.photos/400/400?random=${i + 1}`}
                  alt={`Experiencia Erasmus+ ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div className="text-white">
                    <p className="font-bold">@estudiante{i + 1}</p>
                    <p className="text-sm text-white/80">#ErasmusPlus</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Experiences;
