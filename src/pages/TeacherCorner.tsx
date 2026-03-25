import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Lock, FileText, Globe2, Settings, LogOut, Plus, Trash2, Edit3,
  Save, X, Eye, EyeOff, Briefcase, BookOpen, FolderOpen,
  ChevronRight, User, Image, MapPin, Calendar, Users, Tag
} from 'lucide-react';
import { useCMSStore, type Mobility, type BlogPost, type SiteDocument } from '@/store/cmsStore';

type Tab = 'mobilities' | 'blog' | 'documents' | 'settings';

/* ──────────────── LOGIN SCREEN ──────────────── */
const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useCMSStore(s => s.login);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = login(username, password);
    if (!ok) setError('Credenciales incorrectas. Contacta con la coordinación Erasmus+.');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-24 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-eu-blue to-eu-blue-dark rounded-2xl flex items-center justify-center shadow-glow-blue">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-black mb-2"><span className="gradient-text">Rincón del Profesor</span></h1>
            <p className="text-text-secondary dark:text-gray-400">Acceso exclusivo para coordinadores Erasmus+</p>
          </div>
          <form onSubmit={handleLogin} className="bg-white dark:bg-gray-900 rounded-bento p-8 shadow-bento">
            {error && <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">{error}</div>}
            <div className="mb-5">
              <label className="block text-sm font-medium mb-2"><User className="w-4 h-4 inline mr-1" />Nombre de usuario</label>
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} placeholder="Nombre" className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue focus:border-transparent" required />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2"><Lock className="w-4 h-4 inline mr-1" />Contraseña</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-eu-blue focus:border-transparent" required />
            </div>
            <button type="submit" className="w-full py-4 bg-gradient-to-r from-eu-blue to-eu-blue-light text-white font-bold rounded-xl hover:shadow-glow-blue transition-shadow">Acceder al Panel</button>
          </form>
          <Link to="/job-shadowing" className="mt-6 flex items-center justify-between p-5 bg-gradient-to-r from-eu-blue/5 to-eu-yellow/5 dark:from-eu-blue/10 dark:to-eu-yellow/10 rounded-bento border border-eu-blue/20 hover:border-eu-blue/40 transition-colors group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-eu-yellow/20 flex items-center justify-center"><Briefcase className="w-5 h-5 text-eu-blue" /></div>
              <div><p className="font-bold text-sm">Job Shadowing</p><p className="text-xs text-text-secondary">Baremo, cuestionario y solicitud docente</p></div>
            </div>
            <ChevronRight className="w-5 h-5 text-eu-blue group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

/* ──────────────── MOBILITY EDITOR ──────────────── */
const emptyMobility = (): Omit<Mobility, 'id' | 'createdAt' | 'updatedAt'> => ({
  title: '', country: '', city: '', flag: '🇪🇺', description: '', duration: '', participants: 0, date: '', type: 'group', project: 'ka122', image: '', videoUrl: '', tags: [], highlights: [], visible: true, order: 0,
});

const MobilityEditor = ({ mobility, onSave, onCancel }: { mobility: Partial<Mobility> | null; onSave: (data: Record<string, unknown>) => void; onCancel: () => void }) => {
  const [form, setForm] = useState<Record<string, unknown>>({ ...emptyMobility(), ...mobility });
  const set = (key: string, val: unknown) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold">{mobility?.id ? 'Editar Movilidad' : 'Nueva Movilidad'}</h3>
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><X className="w-5 h-5" /></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Título</label><input value={String(form.title || '')} onChange={e => set('title', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">País</label><input value={String(form.country || '')} onChange={e => set('country', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Ciudad</label><input value={String(form.city || '')} onChange={e => set('city', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Bandera (emoji)</label><input value={String(form.flag || '')} onChange={e => set('flag', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Duración</label><input value={String(form.duration || '')} onChange={e => set('duration', e.target.value)} placeholder="7 días" className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Participantes</label><input type="number" value={Number(form.participants || 0)} onChange={e => set('participants', parseInt(e.target.value) || 0)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Fecha</label><input value={String(form.date || '')} onChange={e => set('date', e.target.value)} placeholder="2025" className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div>
          <label className="block text-sm font-medium mb-1">Tipo</label>
          <select value={String(form.type || 'group')} onChange={e => set('type', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800">
            <option value="group">En grupo</option><option value="individual">Individual</option><option value="job-shadowing">Job Shadowing</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Proyecto</label>
          <select value={String(form.project || 'ka122')} onChange={e => set('project', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800">
            <option value="ka122">KA122-SCH Democralfa</option><option value="ka121">KA121 2026</option><option value="general">General</option>
          </select>
        </div>
        <div><label className="block text-sm font-medium mb-1">URL de imagen</label><input value={String(form.image || '')} onChange={e => set('image', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">URL de vídeo (opcional)</label><input value={String(form.videoUrl || '')} onChange={e => set('videoUrl', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Descripción</label><textarea value={String(form.description || '')} onChange={e => set('description', e.target.value)} rows={3} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 resize-y" /></div>
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Etiquetas (separadas por coma)</label><input value={Array.isArray(form.tags) ? form.tags.join(', ') : ''} onChange={e => set('tags', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Aspectos destacados (separados por coma)</label><input value={Array.isArray(form.highlights) ? form.highlights.join(', ') : ''} onChange={e => set('highlights', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
      </div>
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!form.visible} onChange={e => set('visible', e.target.checked)} className="rounded" /><span className="text-sm">Visible en la web</span></label>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">Cancelar</button>
          <button onClick={() => onSave(form)} className="px-6 py-2 bg-eu-blue text-white rounded-xl hover:shadow-glow-blue transition-shadow flex items-center gap-2"><Save className="w-4 h-4" />Guardar</button>
        </div>
      </div>
    </motion.div>
  );
};

/* ──────────────── BLOG EDITOR ──────────────── */
const emptyBlogPost = (): Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'> => ({
  title: '', excerpt: '', content: '', author: 'Coordinación Erasmus+', date: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }), readTime: '5 min', category: 'General', image: '', featured: false, visible: true,
});

const BlogEditor = ({ post, onSave, onCancel }: { post: Partial<BlogPost> | null; onSave: (data: Record<string, unknown>) => void; onCancel: () => void }) => {
  const [form, setForm] = useState<Record<string, unknown>>({ ...emptyBlogPost(), ...post });
  const set = (key: string, val: unknown) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold">{post?.id ? 'Editar Entrada' : 'Nueva Entrada de Blog'}</h3>
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><X className="w-5 h-5" /></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Título</label><input value={String(form.title || '')} onChange={e => set('title', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Extracto</label><textarea value={String(form.excerpt || '')} onChange={e => set('excerpt', e.target.value)} rows={2} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 resize-y" /></div>
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Contenido</label><textarea value={String(form.content || '')} onChange={e => set('content', e.target.value)} rows={6} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 resize-y" placeholder="Escribe el contenido completo aquí..." /></div>
        <div><label className="block text-sm font-medium mb-1">Autor</label><input value={String(form.author || '')} onChange={e => set('author', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Categoría</label><input value={String(form.category || '')} onChange={e => set('category', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Tiempo de lectura</label><input value={String(form.readTime || '')} onChange={e => set('readTime', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">URL de imagen</label><input value={String(form.image || '')} onChange={e => set('image', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
      </div>
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!form.visible} onChange={e => set('visible', e.target.checked)} className="rounded" /><span className="text-sm">Visible</span></label>
          <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!form.featured} onChange={e => set('featured', e.target.checked)} className="rounded" /><span className="text-sm">Destacada</span></label>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">Cancelar</button>
          <button onClick={() => onSave(form)} className="px-6 py-2 bg-eu-blue text-white rounded-xl hover:shadow-glow-blue transition-shadow flex items-center gap-2"><Save className="w-4 h-4" />Guardar</button>
        </div>
      </div>
    </motion.div>
  );
};

/* ──────────────── DOCUMENT EDITOR ──────────────── */
const emptyDoc = (): Omit<SiteDocument, 'id'> => ({
  name: '', category: 'General', type: 'PDF', size: '', href: '', visible: true, order: 0,
});

const DocEditor = ({ doc, onSave, onCancel }: { doc: Partial<SiteDocument> | null; onSave: (data: Record<string, unknown>) => void; onCancel: () => void }) => {
  const [form, setForm] = useState<Record<string, unknown>>({ ...emptyDoc(), ...doc });
  const set = (key: string, val: unknown) => setForm(prev => ({ ...prev, [key]: val }));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold">{doc?.id ? 'Editar Documento' : 'Nuevo Documento'}</h3>
        <button onClick={onCancel} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><X className="w-5 h-5" /></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Nombre</label><input value={String(form.name || '')} onChange={e => set('name', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Categoría</label><input value={String(form.category || '')} onChange={e => set('category', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Tipo (PDF, DOCX, etc.)</label><input value={String(form.type || '')} onChange={e => set('type', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">Tamaño</label><input value={String(form.size || '')} onChange={e => set('size', e.target.value)} placeholder="25 KB" className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
        <div><label className="block text-sm font-medium mb-1">URL del archivo</label><input value={String(form.href || '')} onChange={e => set('href', e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
      </div>
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={!!form.visible} onChange={e => set('visible', e.target.checked)} className="rounded" /><span className="text-sm">Visible</span></label>
        <div className="flex gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800">Cancelar</button>
          <button onClick={() => onSave(form)} className="px-6 py-2 bg-eu-blue text-white rounded-xl hover:shadow-glow-blue transition-shadow flex items-center gap-2"><Save className="w-4 h-4" />Guardar</button>
        </div>
      </div>
    </motion.div>
  );
};

/* ──────────────── MAIN CMS DASHBOARD ──────────────── */
const TeacherCorner = () => {
  const { isAuthenticated, currentUser, logout, mobilities, blogPosts, documents, settings,
    addMobility, updateMobility, deleteMobility, addBlogPost, updateBlogPost, deleteBlogPost,
    addDocument, updateDocument, deleteDocument, updateSettings } = useCMSStore();

  const [activeTab, setActiveTab] = useState<Tab>('mobilities');
  const [editingMobility, setEditingMobility] = useState<Partial<Mobility> | null | 'new'>(null);
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null | 'new'>(null);
  const [editingDoc, setEditingDoc] = useState<Partial<SiteDocument> | null | 'new'>(null);
  const [settingsForm, setSettingsForm] = useState(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  if (!isAuthenticated) return <LoginScreen />;

  const tabs: { key: Tab; label: string; icon: React.ElementType; count?: number }[] = [
    { key: 'mobilities', label: 'Movilidades', icon: Globe2, count: mobilities.length },
    { key: 'blog', label: 'Blog', icon: BookOpen, count: blogPosts.length },
    { key: 'documents', label: 'Documentos', icon: FolderOpen, count: documents.length },
    { key: 'settings', label: 'Ajustes del Sitio', icon: Settings },
  ];

  const handleSaveMobility = (data: Record<string, unknown>) => {
    if (editingMobility && editingMobility !== 'new' && (editingMobility as Mobility).id) {
      updateMobility((editingMobility as Mobility).id, data as Partial<Mobility>);
    } else {
      addMobility(data as Omit<Mobility, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setEditingMobility(null);
  };

  const handleSavePost = (data: Record<string, unknown>) => {
    if (editingPost && editingPost !== 'new' && (editingPost as BlogPost).id) {
      updateBlogPost((editingPost as BlogPost).id, data as Partial<BlogPost>);
    } else {
      addBlogPost(data as Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setEditingPost(null);
  };

  const handleSaveDoc = (data: Record<string, unknown>) => {
    if (editingDoc && editingDoc !== 'new' && (editingDoc as SiteDocument).id) {
      updateDocument((editingDoc as SiteDocument).id, data as Partial<SiteDocument>);
    } else {
      addDocument(data as Omit<SiteDocument, 'id'>);
    }
    setEditingDoc(null);
  };

  const handleSaveSettings = () => {
    updateSettings(settingsForm);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-24 min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-black"><span className="gradient-text">Panel de Gestión CMS</span></h1>
            <p className="text-text-secondary">Bienvenid@, <strong>{currentUser}</strong> · Los cambios se aplican en tiempo real</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
            <LogOut className="w-4 h-4" />Cerrar sesión
          </button>
        </div>

        {/* Sync indicator */}
        <div className="mb-6 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-green-700 dark:text-green-400">Sincronización en tiempo real activa — Los cambios se reflejan instantáneamente en todas las pestañas</span>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white dark:bg-gray-900 rounded-xl p-1.5 shadow-sm border border-gray-200 dark:border-gray-700">
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.key ? 'bg-eu-blue text-white shadow-md' : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-text-secondary'}`}>
              <tab.icon className="w-4 h-4" />{tab.label}
              {tab.count !== undefined && <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab.key ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-700'}`}>{tab.count}</span>}
            </button>
          ))}
        </div>

        {/* ── TAB: MOVILIDADES ── */}
        <AnimatePresence mode="wait">
          {activeTab === 'mobilities' && (
            <motion.div key="mob" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {editingMobility ? (
                <MobilityEditor mobility={editingMobility === 'new' ? null : editingMobility as Partial<Mobility>} onSave={handleSaveMobility} onCancel={() => setEditingMobility(null)} />
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold flex items-center gap-2"><Globe2 className="w-5 h-5 text-eu-blue" />Movilidades</h2>
                    <button onClick={() => setEditingMobility('new')} className="flex items-center gap-2 px-4 py-2 bg-eu-blue text-white rounded-xl text-sm hover:shadow-glow-blue transition-shadow"><Plus className="w-4 h-4" />Añadir Movilidad</button>
                  </div>
                  <div className="space-y-3">
                    {mobilities.map(m => (
                      <div key={m.id} className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        {m.image && <img src={m.image} alt={m.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-bold truncate">{m.flag} {m.title}</h3>
                            {!m.visible && <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded">Oculta</span>}
                          </div>
                          <p className="text-sm text-text-secondary flex items-center gap-3 flex-wrap mt-1">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{m.city}, {m.country}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{m.date}</span>
                            <span className="flex items-center gap-1"><Users className="w-3 h-3" />{m.participants}</span>
                            <span className="flex items-center gap-1"><Tag className="w-3 h-3" />{m.project.toUpperCase()}</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button onClick={() => updateMobility(m.id, { visible: !m.visible })} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg" title={m.visible ? 'Ocultar' : 'Mostrar'}>
                            {m.visible ? <Eye className="w-4 h-4 text-green-500" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                          </button>
                          <button onClick={() => setEditingMobility(m)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><Edit3 className="w-4 h-4 text-eu-blue" /></button>
                          <button onClick={() => { if (confirm('¿Eliminar esta movilidad?')) deleteMobility(m.id); }} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><Trash2 className="w-4 h-4 text-red-500" /></button>
                        </div>
                      </div>
                    ))}
                    {mobilities.length === 0 && <p className="text-center py-8 text-text-secondary">No hay movilidades. Haz clic en «Añadir Movilidad» para crear la primera.</p>}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* ── TAB: BLOG ── */}
          {activeTab === 'blog' && (
            <motion.div key="blog" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {editingPost ? (
                <BlogEditor post={editingPost === 'new' ? null : editingPost as Partial<BlogPost>} onSave={handleSavePost} onCancel={() => setEditingPost(null)} />
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold flex items-center gap-2"><BookOpen className="w-5 h-5 text-eu-blue" />Entradas del Blog</h2>
                    <button onClick={() => setEditingPost('new')} className="flex items-center gap-2 px-4 py-2 bg-eu-blue text-white rounded-xl text-sm hover:shadow-glow-blue transition-shadow"><Plus className="w-4 h-4" />Nueva Entrada</button>
                  </div>
                  <div className="space-y-3">
                    {blogPosts.map(p => (
                      <div key={p.id} className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        {p.image && <img src={p.image} alt={p.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-bold truncate">{p.title}</h3>
                            {p.featured && <span className="text-xs bg-eu-yellow/20 text-eu-blue px-2 py-0.5 rounded font-medium">Destacada</span>}
                            {!p.visible && <span className="text-xs bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded">Oculta</span>}
                          </div>
                          <p className="text-sm text-text-secondary mt-1">{p.author} · {p.date} · {p.readTime}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button onClick={() => updateBlogPost(p.id, { visible: !p.visible })} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                            {p.visible ? <Eye className="w-4 h-4 text-green-500" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                          </button>
                          <button onClick={() => setEditingPost(p)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><Edit3 className="w-4 h-4 text-eu-blue" /></button>
                          <button onClick={() => { if (confirm('¿Eliminar esta entrada?')) deleteBlogPost(p.id); }} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><Trash2 className="w-4 h-4 text-red-500" /></button>
                        </div>
                      </div>
                    ))}
                    {blogPosts.length === 0 && <p className="text-center py-8 text-text-secondary">No hay entradas. Haz clic en «Nueva Entrada» para crear la primera.</p>}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* ── TAB: DOCUMENTOS ── */}
          {activeTab === 'documents' && (
            <motion.div key="docs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {editingDoc ? (
                <DocEditor doc={editingDoc === 'new' ? null : editingDoc as Partial<SiteDocument>} onSave={handleSaveDoc} onCancel={() => setEditingDoc(null)} />
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold flex items-center gap-2"><FolderOpen className="w-5 h-5 text-eu-blue" />Documentos y Archivos</h2>
                    <button onClick={() => setEditingDoc('new')} className="flex items-center gap-2 px-4 py-2 bg-eu-blue text-white rounded-xl text-sm hover:shadow-glow-blue transition-shadow"><Plus className="w-4 h-4" />Nuevo Documento</button>
                  </div>
                  <div className="space-y-3">
                    {documents.map(d => (
                      <div key={d.id} className="bg-white dark:bg-gray-900 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-eu-blue/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-6 h-6 text-eu-blue" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold truncate">{d.name}</h3>
                          <p className="text-sm text-text-secondary">{d.category} · {d.type} · {d.size}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          {d.href && <a href={d.href} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><Image className="w-4 h-4 text-gray-500" /></a>}
                          <button onClick={() => updateDocument(d.id, { visible: !d.visible })} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                            {d.visible ? <Eye className="w-4 h-4 text-green-500" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                          </button>
                          <button onClick={() => setEditingDoc(d)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"><Edit3 className="w-4 h-4 text-eu-blue" /></button>
                          <button onClick={() => { if (confirm('¿Eliminar este documento?')) deleteDocument(d.id); }} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><Trash2 className="w-4 h-4 text-red-500" /></button>
                        </div>
                      </div>
                    ))}
                    {documents.length === 0 && <p className="text-center py-8 text-text-secondary">No hay documentos.</p>}
                  </div>
                </>
              )}
            </motion.div>
          )}

          {/* ── TAB: SETTINGS ── */}
          {activeTab === 'settings' && (
            <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="bg-white dark:bg-gray-900 rounded-bento p-6 shadow-bento border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-bold flex items-center gap-2 mb-6"><Settings className="w-5 h-5 text-eu-blue" />Ajustes del Sitio Web</h2>
                <p className="text-sm text-text-secondary mb-6">Estos ajustes afectan a toda la web. Los cambios se reflejan instantáneamente.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium mb-1">Nombre del instituto</label><input value={settingsForm.instituteName} onChange={e => setSettingsForm(p => ({ ...p, instituteName: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div><label className="block text-sm font-medium mb-1">Ciudad</label><input value={settingsForm.city} onChange={e => setSettingsForm(p => ({ ...p, city: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div><label className="block text-sm font-medium mb-1">Dirección</label><input value={settingsForm.address} onChange={e => setSettingsForm(p => ({ ...p, address: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div><label className="block text-sm font-medium mb-1">Código Postal</label><input value={settingsForm.postalCode} onChange={e => setSettingsForm(p => ({ ...p, postalCode: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div><label className="block text-sm font-medium mb-1">Teléfono</label><input value={settingsForm.phone} onChange={e => setSettingsForm(p => ({ ...p, phone: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div><label className="block text-sm font-medium mb-1">Email</label><input value={settingsForm.email} onChange={e => setSettingsForm(p => ({ ...p, email: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div><label className="block text-sm font-medium mb-1">Web oficial</label><input value={settingsForm.website} onChange={e => setSettingsForm(p => ({ ...p, website: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div><label className="block text-sm font-medium mb-1">Código Erasmus</label><input value={settingsForm.erasmusCode} onChange={e => setSettingsForm(p => ({ ...p, erasmusCode: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Título Hero</label><input value={settingsForm.heroTitle} onChange={e => setSettingsForm(p => ({ ...p, heroTitle: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Subtítulo Hero</label><input value={settingsForm.heroSubtitle} onChange={e => setSettingsForm(p => ({ ...p, heroSubtitle: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Descripción Hero</label><textarea value={settingsForm.heroDescription} onChange={e => setSettingsForm(p => ({ ...p, heroDescription: e.target.value }))} rows={3} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 resize-y" /></div>
                  <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Texto del pie de página</label><input value={settingsForm.footerText} onChange={e => setSettingsForm(p => ({ ...p, footerText: e.target.value }))} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" /></div>
                  <div className="md:col-span-2 border-t border-gray-200 dark:border-gray-700 pt-4 mt-2">
                    <h3 className="font-medium mb-3">Banner de anuncio</h3>
                    <div className="flex flex-col gap-3">
                      <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={settingsForm.announcementVisible} onChange={e => setSettingsForm(p => ({ ...p, announcementVisible: e.target.checked }))} className="rounded" /><span className="text-sm">Mostrar banner de anuncio</span></label>
                      <input value={settingsForm.announcementBanner} onChange={e => setSettingsForm(p => ({ ...p, announcementBanner: e.target.value }))} placeholder="Texto del anuncio..." className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  {settingsSaved && <span className="text-green-600 dark:text-green-400 text-sm font-medium">✓ Guardado correctamente</span>}
                  <button onClick={handleSaveSettings} className="px-6 py-2.5 bg-eu-blue text-white rounded-xl hover:shadow-glow-blue transition-shadow flex items-center gap-2"><Save className="w-4 h-4" />Guardar Ajustes</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default TeacherCorner;
