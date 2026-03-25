import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ─── Tipos ─────────────────────────────────────────────

export interface Mobility {
  id: string;
  title: string;
  country: string;
  city: string;
  flag: string;
  description: string;
  duration: string;
  participants: number;
  date: string;
  type: 'group' | 'individual' | 'job-shadowing';
  project: 'ka122' | 'ka121' | 'general';
  image: string;
  videoUrl?: string;
  tags: string[];
  highlights: string[];
  visible: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  featured: boolean;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SiteDocument {
  id: string;
  name: string;
  category: string;
  type: string;
  size: string;
  href: string;
  visible: boolean;
  order: number;
}

export interface SiteSettings {
  instituteName: string;
  instituteFullName: string;
  city: string;
  address: string;
  postalCode: string;
  phone: string;
  email: string;
  erasmusCode: string;
  website: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  footerText: string;
  socialInstagram: string;
  socialYoutube: string;
  socialTwitter: string;
  announcementBanner: string;
  announcementVisible: boolean;
}

export interface CMSState {
  // Auth
  isAuthenticated: boolean;
  currentUser: string;

  // Data
  mobilities: Mobility[];
  blogPosts: BlogPost[];
  documents: SiteDocument[];
  settings: SiteSettings;

  // Auth actions
  login: (username: string, password: string) => boolean;
  logout: () => void;

  // Mobility CRUD
  addMobility: (mobility: Omit<Mobility, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateMobility: (id: string, data: Partial<Mobility>) => void;
  deleteMobility: (id: string) => void;
  reorderMobilities: (ids: string[]) => void;

  // Blog CRUD
  addBlogPost: (post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateBlogPost: (id: string, data: Partial<BlogPost>) => void;
  deleteBlogPost: (id: string) => void;

  // Document CRUD
  addDocument: (doc: Omit<SiteDocument, 'id'>) => void;
  updateDocument: (id: string, data: Partial<SiteDocument>) => void;
  deleteDocument: (id: string) => void;

  // Settings
  updateSettings: (settings: Partial<SiteSettings>) => void;

  // Sync
  _syncVersion: number;
}

// ─── Datos iniciales reales del IES Enrique Tierno Galván ──────

const defaultSettings: SiteSettings = {
  instituteName: 'IES Enrique Tierno Galván',
  instituteFullName: 'Instituto de Educación Secundaria Enrique Tierno Galván',
  city: 'Moncada',
  address: 'Carrer Colón, 22',
  postalCode: '46113',
  phone: '+34 961 390 711',
  email: 'secretaria@iesetg.es',
  erasmusCode: 'Erasmus+ SCH',
  website: 'https://portal.edu.gva.es/iesetg/',
  heroTitle: 'Erasmus+ IES Enrique Tierno Galván',
  heroSubtitle: 'Moncada · Valencia · Erasmus+ SCH',
  heroDescription: 'Portal oficial del programa Erasmus+ del IES Enrique Tierno Galván de Moncada. Movilidades de alumnado, Job Shadowing docente y proyectos de cooperación europea.',
  footerText: 'Portal Erasmus+ del IES Enrique Tierno Galván de Moncada (Valencia)',
  socialInstagram: '',
  socialYoutube: '',
  socialTwitter: '',
  announcementBanner: '',
  announcementVisible: false,
};

const defaultMobilities: Mobility[] = [
  {
    id: 'grecia-2025',
    title: 'Movilidad en grupo a Grecia',
    country: 'Grecia',
    city: 'Grecia',
    flag: '🇬🇷',
    description: 'Movilidad en grupo de 7 días en Grecia dentro del proyecto Erasmus+. Estudiantes y docentes del IES Enrique Tierno Galván compartieron aprendizajes, cultura y crearon lazos internacionales con centros educativos europeos.',
    duration: '7 días',
    participants: 20,
    date: '2025',
    type: 'group',
    project: 'ka122',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800',
    videoUrl: '/media/grecia/erasmus-grecia-movilidad.mp4',
    tags: ['Movilidad en grupo', 'Intercambio cultural', 'Patrimonio histórico', 'Convivencia multicultural'],
    highlights: ['Intercambio con centros griegos', 'Talleres interculturales', 'Visitas culturales', 'Convivencia europea'],
    visible: true,
    order: 1,
    createdAt: '2025-01-01',
    updatedAt: '2025-01-01',
  },
];

const defaultBlogPosts: BlogPost[] = [
  {
    id: 'grecia-movilidad-2025',
    title: 'Movilidad en grupo a Grecia: 7 días de aprendizaje e intercambio',
    excerpt: 'Estudiantes y docentes del IES Enrique Tierno Galván de Moncada vivieron una semana en Grecia dentro del programa Erasmus+, trabajando con alumnado griego en proyectos interculturales.',
    content: '',
    author: 'Coordinación Erasmus+',
    date: '20 Enero 2025',
    readTime: '7 min',
    category: 'Movilidades',
    image: 'https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?w=800',
    featured: true,
    visible: true,
    createdAt: '2025-01-20',
    updatedAt: '2025-01-20',
  },
  {
    id: 'job-shadowing-info',
    title: 'Job Shadowing: desarrollo profesional docente en Europa',
    excerpt: 'El programa Job Shadowing del IES Enrique Tierno Galván permite a docentes observar y participar en prácticas educativas de centros europeos. Consulta el baremo de méritos y cómo presentar tu candidatura.',
    content: '',
    author: 'Coordinación Erasmus+',
    date: '15 Enero 2025',
    readTime: '10 min',
    category: 'Docentes',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800',
    featured: false,
    visible: true,
    createdAt: '2025-01-15',
    updatedAt: '2025-01-15',
  },
];

const defaultDocuments: SiteDocument[] = [
  {
    id: 'baremo-js',
    name: 'Baremo de selección – Job Shadowing',
    category: 'Job Shadowing – Docentes',
    type: 'PDF',
    size: '25 KB',
    href: '/media/docs/baremo-erasmus-job-shadowing.pdf',
    visible: true,
    order: 1,
  },
  {
    id: 'cuestionario-js',
    name: 'Cuestionario de solicitud – Job Shadowing',
    category: 'Job Shadowing – Docentes',
    type: 'DOCX',
    size: '326 KB',
    href: '/media/docs/cuestionario-solicitud-job-shadowing.docx',
    visible: true,
    order: 2,
  },
  {
    id: 'video-grecia',
    name: 'Vídeo Movilidad Grecia',
    category: 'Multimedia',
    type: 'MP4',
    size: '36 MB',
    href: '/media/grecia/erasmus-grecia-movilidad.mp4',
    visible: true,
    order: 3,
  },
];

// ─── BroadcastChannel para sincronización en tiempo real ───

let broadcastChannel: BroadcastChannel | null = null;
try {
  broadcastChannel = new BroadcastChannel('erasmus-cms-sync');
} catch {
  // BroadcastChannel not supported in this browser
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// ─── Store ─────────────────────────────────────────────

export const useCMSStore = create<CMSState>()(
  persist(
    (set) => ({
      // Auth
      isAuthenticated: false,
      currentUser: '',

      // Data
      mobilities: defaultMobilities,
      blogPosts: defaultBlogPosts,
      documents: defaultDocuments,
      settings: defaultSettings,
      _syncVersion: 0,

      // Auth actions
      login: (username: string, password: string) => {
        // Credenciales del instituto
        const validCredentials = [
          { user: 'Yasmina', pass: '1234' },
          { user: 'yasmina', pass: '1234' },
          { user: 'admin', pass: 'erasmus2025' },
        ];
        const isValid = validCredentials.some(
          c => c.user === username && c.pass === password
        );
        if (isValid) {
          set({ isAuthenticated: true, currentUser: username });
          return true;
        }
        return false;
      },

      logout: () => set({ isAuthenticated: false, currentUser: '' }),

      // Mobility CRUD
      addMobility: (mobility) => {
        const now = new Date().toISOString();
        const newMobility: Mobility = {
          ...mobility,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        };
        set(state => {
          const updated = { mobilities: [...state.mobilities, newMobility], _syncVersion: state._syncVersion + 1 };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      updateMobility: (id, data) => {
        set(state => {
          const updated = {
            mobilities: state.mobilities.map(m =>
              m.id === id ? { ...m, ...data, updatedAt: new Date().toISOString() } : m
            ),
            _syncVersion: state._syncVersion + 1,
          };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      deleteMobility: (id) => {
        set(state => {
          const updated = {
            mobilities: state.mobilities.filter(m => m.id !== id),
            _syncVersion: state._syncVersion + 1,
          };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      reorderMobilities: (ids) => {
        set(state => {
          const ordered = ids.map((id, index) => {
            const m = state.mobilities.find(mob => mob.id === id);
            return m ? { ...m, order: index + 1 } : null;
          }).filter(Boolean) as Mobility[];
          return { mobilities: ordered, _syncVersion: state._syncVersion + 1 };
        });
      },

      // Blog CRUD
      addBlogPost: (post) => {
        const now = new Date().toISOString();
        const newPost: BlogPost = {
          ...post,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        };
        set(state => {
          const updated = { blogPosts: [...state.blogPosts, newPost], _syncVersion: state._syncVersion + 1 };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      updateBlogPost: (id, data) => {
        set(state => {
          const updated = {
            blogPosts: state.blogPosts.map(p =>
              p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
            ),
            _syncVersion: state._syncVersion + 1,
          };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      deleteBlogPost: (id) => {
        set(state => {
          const updated = {
            blogPosts: state.blogPosts.filter(p => p.id !== id),
            _syncVersion: state._syncVersion + 1,
          };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      // Document CRUD
      addDocument: (doc) => {
        const newDoc: SiteDocument = { ...doc, id: generateId() };
        set(state => {
          const updated = { documents: [...state.documents, newDoc], _syncVersion: state._syncVersion + 1 };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      updateDocument: (id, data) => {
        set(state => {
          const updated = {
            documents: state.documents.map(d => d.id === id ? { ...d, ...data } : d),
            _syncVersion: state._syncVersion + 1,
          };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      deleteDocument: (id) => {
        set(state => {
          const updated = {
            documents: state.documents.filter(d => d.id !== id),
            _syncVersion: state._syncVersion + 1,
          };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },

      // Settings
      updateSettings: (newSettings) => {
        set(state => {
          const updated = {
            settings: { ...state.settings, ...newSettings },
            _syncVersion: state._syncVersion + 1,
          };
          broadcastChannel?.postMessage({ type: 'sync', version: updated._syncVersion });
          return updated;
        });
      },
    }),
    {
      name: 'erasmus-cms-data',
    }
  )
);

// ─── Escuchar cambios de otras pestañas/ventanas ───────

if (broadcastChannel) {
  broadcastChannel.onmessage = () => {
    // Cuando otra pestaña modifica datos, recargamos desde localStorage
    const stored = localStorage.getItem('erasmus-cms-data');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.state) {
          useCMSStore.setState({
            mobilities: parsed.state.mobilities,
            blogPosts: parsed.state.blogPosts,
            documents: parsed.state.documents,
            settings: parsed.state.settings,
            _syncVersion: parsed.state._syncVersion,
          });
        }
      } catch {
        // Ignore parse errors
      }
    }
  };
}

// También escuchar cambios de localStorage desde otras tabs
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === 'erasmus-cms-data' && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        if (parsed.state) {
          useCMSStore.setState({
            mobilities: parsed.state.mobilities,
            blogPosts: parsed.state.blogPosts,
            documents: parsed.state.documents,
            settings: parsed.state.settings,
            _syncVersion: parsed.state._syncVersion,
          });
        }
      } catch {
        // Ignore parse errors
      }
    }
  });
}
