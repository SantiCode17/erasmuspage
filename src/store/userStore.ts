import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Tipos para el sistema de gamificación
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: string;
  xp: number;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface UserProgress {
  level: number;
  xp: number;
  currentStep: number;
  badges: Badge[];
  tasksCompleted: string[];
  destinationsViewed: string[];
  resourcesDownloaded: string[];
  testimonialsWatched: number;
  quizCompleted: boolean;
  applicationStarted: boolean;
  applicationCompleted: boolean;
}

interface UserState {
  isLoggedIn: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  } | null;
  progress: UserProgress;
  
  // Actions
  login: (user: UserState['user']) => void;
  logout: () => void;
  addXP: (amount: number) => void;
  unlockBadge: (badgeId: string) => void;
  completeTask: (taskId: string) => void;
  viewDestination: (destinationId: string) => void;
  downloadResource: (resourceId: string) => void;
  watchTestimonial: () => void;
  completeQuiz: () => void;
  startApplication: () => void;
  completeApplication: () => void;
  setStep: (step: number) => void;
}

const initialBadges: Badge[] = [
  {
    id: 'first-steps',
    name: 'Primeros Pasos',
    description: 'Leíste la guía completa',
    icon: '🛂',
    requirement: 'Leer la guía del estudiante',
    xp: 100,
    unlocked: false,
  },
  {
    id: 'adventurer',
    name: 'Aventurero',
    description: 'Enviaste tu solicitud',
    icon: '📝',
    requirement: 'Enviar formulario de solicitud',
    xp: 100,
    unlocked: false,
  },
  {
    id: 'explorer',
    name: 'Explorador',
    description: 'Completaste el test de destinos',
    icon: '🌍',
    requirement: 'Completar quiz de matchmaking',
    xp: 100,
    unlocked: false,
  },
  {
    id: 'studious',
    name: 'Estudioso',
    description: 'Viste 5 recursos educativos',
    icon: '📚',
    requirement: 'Descargar 5 recursos',
    xp: 100,
    unlocked: false,
  },
  {
    id: 'inspired',
    name: 'Inspirado',
    description: 'Viste 10 testimonios',
    icon: '🎥',
    requirement: 'Ver 10 videos de experiencias',
    xp: 100,
    unlocked: false,
  },
  {
    id: 'ambassador',
    name: 'Embajador',
    description: 'Compartiste en redes sociales',
    icon: '🏆',
    requirement: 'Compartir contenido en RRSS',
    xp: 100,
    unlocked: false,
  },
];

const initialProgress: UserProgress = {
  level: 1,
  xp: 0,
  currentStep: 1,
  badges: initialBadges,
  tasksCompleted: [],
  destinationsViewed: [],
  resourcesDownloaded: [],
  testimonialsWatched: 0,
  quizCompleted: false,
  applicationStarted: false,
  applicationCompleted: false,
};

const XP_PER_LEVEL = 500;

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      user: null,
      progress: initialProgress,

      login: (user) => set({ isLoggedIn: true, user }),
      
      logout: () => set({ 
        isLoggedIn: false, 
        user: null,
        progress: initialProgress 
      }),

      addXP: (amount) => set((state) => {
        const newXP = state.progress.xp + amount;
        const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
        return {
          progress: {
            ...state.progress,
            xp: newXP,
            level: newLevel,
          },
        };
      }),

      unlockBadge: (badgeId) => set((state) => {
        const badges = state.progress.badges.map((badge) =>
          badge.id === badgeId && !badge.unlocked
            ? { ...badge, unlocked: true, unlockedAt: new Date() }
            : badge
        );
        const badgeUnlocked = state.progress.badges.find(
          (b) => b.id === badgeId && !b.unlocked
        );
        const xpToAdd = badgeUnlocked ? badgeUnlocked.xp : 0;
        const newXP = state.progress.xp + xpToAdd;
        
        return {
          progress: {
            ...state.progress,
            badges,
            xp: newXP,
            level: Math.floor(newXP / XP_PER_LEVEL) + 1,
          },
        };
      }),

      completeTask: (taskId) => set((state) => {
        if (state.progress.tasksCompleted.includes(taskId)) return state;
        return {
          progress: {
            ...state.progress,
            tasksCompleted: [...state.progress.tasksCompleted, taskId],
          },
        };
      }),

      viewDestination: (destinationId) => set((state) => {
        if (state.progress.destinationsViewed.includes(destinationId)) return state;
        return {
          progress: {
            ...state.progress,
            destinationsViewed: [...state.progress.destinationsViewed, destinationId],
          },
        };
      }),

      downloadResource: (resourceId) => set((state) => {
        if (state.progress.resourcesDownloaded.includes(resourceId)) return state;
        const newDownloads = [...state.progress.resourcesDownloaded, resourceId];
        
        // Check if should unlock 'studious' badge
        if (newDownloads.length >= 5) {
          get().unlockBadge('studious');
        }
        
        return {
          progress: {
            ...state.progress,
            resourcesDownloaded: newDownloads,
          },
        };
      }),

      watchTestimonial: () => set((state) => {
        const newCount = state.progress.testimonialsWatched + 1;
        
        // Check if should unlock 'inspired' badge
        if (newCount >= 10) {
          get().unlockBadge('inspired');
        }
        
        return {
          progress: {
            ...state.progress,
            testimonialsWatched: newCount,
          },
        };
      }),

      completeQuiz: () => {
        set((state) => ({
          progress: { ...state.progress, quizCompleted: true },
        }));
        get().unlockBadge('explorer');
      },

      startApplication: () => set((state) => ({
        progress: { ...state.progress, applicationStarted: true },
      })),

      completeApplication: () => {
        set((state) => ({
          progress: { ...state.progress, applicationCompleted: true },
        }));
        get().unlockBadge('adventurer');
      },

      setStep: (step) => set((state) => ({
        progress: { ...state.progress, currentStep: step },
      })),
    }),
    {
      name: 'user-storage',
    }
  )
);
