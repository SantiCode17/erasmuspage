import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Tag, Clock } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'Mi primer mes en Roma: entre pasta y aprendizajes',
    excerpt: 'Descubre cómo fueron mis primeras semanas adaptándome a la vida italiana, desde el choque cultural hasta hacer amigos de toda Europa.',
    author: 'María García',
    avatar: 'https://i.pravatar.cc/150?img=1',
    date: '15 Enero 2024',
    readTime: '5 min',
    category: 'Experiencias',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
    featured: true
  },
  {
    id: 2,
    title: 'Guía definitiva: Qué meter en la maleta para tu Erasmus',
    excerpt: 'Todo lo que necesitas (y lo que NO necesitas) llevar a tu aventura europea. Tips de estudiantes que ya lo vivieron.',
    author: 'Carlos López',
    avatar: 'https://i.pravatar.cc/150?img=2',
    date: '12 Enero 2024',
    readTime: '8 min',
    category: 'Consejos',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
    featured: false
  },
  {
    id: 3,
    title: 'Berlín con presupuesto de estudiante: es posible',
    excerpt: 'Cómo disfrutar de una de las ciudades más caras de Europa sin arruinarte. Trucos, descuentos y lugares secretos.',
    author: 'Ana Martínez',
    avatar: 'https://i.pravatar.cc/150?img=3',
    date: '10 Enero 2024',
    readTime: '6 min',
    category: 'Finanzas',
    image: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?w=800',
    featured: false
  },
  {
    id: 4,
    title: 'El idioma no es barrera: mi experiencia en Portugal',
    excerpt: 'Pensé que el portugués sería fácil... spoiler: no lo es. Pero aquí cuento cómo lo superé y qué aprendí.',
    author: 'Pedro Sánchez',
    avatar: 'https://i.pravatar.cc/150?img=4',
    date: '8 Enero 2024',
    readTime: '4 min',
    category: 'Idiomas',
    image: 'https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=800',
    featured: false
  },
  {
    id: 5,
    title: 'Networking Erasmus: amistades que duran para siempre',
    excerpt: 'Los amigos que hice en mi Erasmus son ahora mi red internacional. Te cuento cómo mantener el contacto.',
    author: 'Laura Fernández',
    avatar: 'https://i.pravatar.cc/150?img=5',
    date: '5 Enero 2024',
    readTime: '5 min',
    category: 'Social',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
    featured: false
  }
];

const categories = ['Todos', 'Experiencias', 'Consejos', 'Finanzas', 'Idiomas', 'Social'];

const Blog = () => {
  const featuredPost = posts.find(p => p.featured);
  const regularPosts = posts.filter(p => !p.featured);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen"
    >
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-12"
          >
            <h1 className="text-h1-mobile md:text-h1-desktop font-black mb-4">
              <span className="gradient-text">Blog</span> Erasmus+
            </h1>
            <p className="text-lg text-text-secondary dark:text-gray-400 max-w-2xl mx-auto">
              Historias, consejos y experiencias de estudiantes que ya vivieron la aventura
            </p>
          </motion.div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat, index) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  index === 0
                    ? 'bg-eu-blue text-white shadow-glow-blue'
                    : 'bg-gray-100 dark:bg-gray-800 text-text-secondary hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Featured Post */}
          {featuredPost && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12 bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento hover:shadow-bento-hover transition-shadow cursor-pointer group"
            >
              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-neon-pink text-white text-sm font-bold rounded-full">
                      ⭐ Destacado
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-eu-blue/10 text-eu-blue text-sm font-medium rounded-full">
                      {featuredPost.category}
                    </span>
                    <span className="text-text-secondary text-sm flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-eu-blue transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-text-secondary dark:text-gray-400 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={featuredPost.avatar}
                        alt={featuredPost.author}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="font-medium">{featuredPost.author}</p>
                        <p className="text-sm text-text-secondary">{featuredPost.date}</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-2 text-eu-blue font-medium group-hover:gap-3 transition-all">
                      Leer más <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-bento overflow-hidden shadow-bento hover:shadow-bento-hover transition-all cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-sm font-medium rounded-full flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-eu-blue transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-text-secondary dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={post.avatar}
                        alt={post.author}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p className="text-sm font-medium">{post.author}</p>
                        <p className="text-xs text-text-secondary flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-text-secondary flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-4 bg-gray-100 dark:bg-gray-800 text-text-primary dark:text-white font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              Cargar más artículos
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Blog;
