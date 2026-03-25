import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Tag, Clock } from 'lucide-react';
import { useCMSStore } from '@/store/cmsStore';

const Blog = () => {
  const allPosts = useCMSStore(s => s.blogPosts).filter(p => p.visible);
  const featuredPost = allPosts.find(p => p.featured);
  const regularPosts = allPosts.filter(p => !p.featured);

  const categories = ['Todos', ...new Set(allPosts.map(p => p.category))];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-20 sm:pt-24 min-h-screen">
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-12">
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-4"><span className="gradient-text">Blog</span> Erasmus+</h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">Historias, novedades y actualizaciones del programa Erasmus+ del IES Enrique Tierno Galván</p>
          </motion.div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat, index) => (
              <motion.button key={cat} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className={`px-5 py-2 rounded-full font-medium transition-all ${index === 0 ? 'bg-eu-blue text-white shadow-glow-blue' : 'bg-gray-100 dark:bg-gray-800 text-text-secondary hover:bg-gray-200 dark:hover:bg-gray-700'}`}>{cat}</motion.button>
            ))}
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-12 bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento hover:shadow-bento-hover transition-shadow cursor-pointer group">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <img src={featuredPost.image} alt={featuredPost.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4"><span className="px-3 py-1 bg-neon-pink text-white text-sm font-bold rounded-full">⭐ Destacado</span></div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-eu-blue/10 text-eu-blue text-sm font-medium rounded-full">{featuredPost.category}</span>
                    <span className="text-text-secondary text-sm flex items-center gap-1"><Clock className="w-4 h-4" />{featuredPost.readTime}</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-eu-blue transition-colors">{featuredPost.title}</h2>
                  <p className="text-text-secondary dark:text-gray-400 mb-6">{featuredPost.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div><p className="font-medium">{featuredPost.author}</p><p className="text-sm text-text-secondary">{featuredPost.date}</p></div>
                    <span className="flex items-center gap-2 text-eu-blue font-medium">Leer más <ArrowRight className="w-4 h-4" /></span>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post, index) => (
              <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento hover:shadow-bento-hover transition-all cursor-pointer group">
                <div className="relative h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4"><span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-sm font-medium rounded-full flex items-center gap-1"><Tag className="w-3 h-3" />{post.category}</span></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-eu-blue transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-text-secondary dark:text-gray-400 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm font-medium">{post.author}</p><p className="text-xs text-text-secondary flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</p></div>
                    <span className="text-xs text-text-secondary flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {allPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text-secondary text-lg">No hay entradas publicadas todavía.</p>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Blog;
