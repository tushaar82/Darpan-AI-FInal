import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  User, 
  Institution, 
  Task, 
  Notification, 
  Document,
  CriterionProgress,
  CGPASimulation,
  UserRole
} from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

interface InstitutionState {
  institution: Institution | null;
  setInstitution: (institution: Institution) => void;
  updateInstitution: (data: Partial<Institution>) => void;
}

interface DashboardState {
  criterionProgress: CriterionProgress[];
  cgpaSimulation: CGPASimulation | null;
  ssrCompletionPercentage: number;
  submissionWindow: {
    date: string;
    daysAway: number;
  } | null;
  setCriterionProgress: (progress: CriterionProgress[]) => void;
  setCgpaSimulation: (simulation: CGPASimulation) => void;
  setSsrCompletionPercentage: (percentage: number) => void;
  setSubmissionWindow: (window: { date: string; daysAway: number } | null) => void;
}

interface TaskState {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  setNotifications: (notifications: Notification[]) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (notification: Notification) => void;
}

interface DocumentState {
  documents: Document[];
  evidenceGaps: number;
  setDocuments: (documents: Document[]) => void;
  addDocument: (document: Document) => void;
  deleteDocument: (id: string) => void;
  setEvidenceGaps: (gaps: number) => void;
}

interface UIState {
  sidebarOpen: boolean;
  currentHelpContent: any | null;
  isHelpDrawerOpen: boolean;
  theme: 'light' | 'dark';
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setCurrentHelpContent: (content: any) => void;
  toggleHelpDrawer: () => void;
  setHelpDrawerOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      updateUser: (userData) => set((state) => ({
        user: state.user ? { ...state.user, ...userData } : null
      })),
    }),
    { name: 'auth-storage' }
  )
);

export const useInstitutionStore = create<InstitutionState>()(
  persist(
    (set) => ({
      institution: null,
      setInstitution: (institution) => set({ institution }),
      updateInstitution: (data) => set((state) => ({
        institution: state.institution ? { ...state.institution, ...data } : null
      })),
    }),
    { name: 'institution-storage' }
  )
);

export const useDashboardStore = create<DashboardState>((set) => ({
  criterionProgress: [],
  cgpaSimulation: null,
  ssrCompletionPercentage: 0,
  submissionWindow: null,
  setCriterionProgress: (progress) => set({ criterionProgress: progress }),
  setCgpaSimulation: (simulation) => set({ cgpaSimulation: simulation }),
  setSsrCompletionPercentage: (percentage) => set({ ssrCompletionPercentage: percentage }),
  setSubmissionWindow: (window) => set({ submissionWindow: window }),
}));

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  setTasks: (tasks) => set({ tasks }),
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map((t) => t.id === id ? { ...t, ...updates } : t)
  })),
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter((t) => t.id !== id)
  })),
}));

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  unreadCount: 0,
  setNotifications: (notifications) => set({ 
    notifications,
    unreadCount: notifications.filter(n => !n.read).length
  }),
  markAsRead: (id) => set((state) => ({
    notifications: state.notifications.map((n) => 
      n.id === id ? { ...n, read: true } : n
    ),
    unreadCount: Math.max(0, state.unreadCount - 1)
  })),
  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
    unreadCount: 0
  })),
  addNotification: (notification) => set((state) => ({
    notifications: [notification, ...state.notifications],
    unreadCount: state.unreadCount + 1
  })),
}));

export const useDocumentStore = create<DocumentState>((set) => ({
  documents: [],
  evidenceGaps: 0,
  setDocuments: (documents) => set({ documents }),
  addDocument: (document) => set((state) => ({ 
    documents: [document, ...state.documents] 
  })),
  deleteDocument: (id) => set((state) => ({
    documents: state.documents.filter((d) => d.id !== id)
  })),
  setEvidenceGaps: (gaps) => set({ evidenceGaps: gaps }),
}));

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  currentHelpContent: null,
  isHelpDrawerOpen: false,
  theme: 'light',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setCurrentHelpContent: (content) => set({ currentHelpContent: content }),
  toggleHelpDrawer: () => set((state) => ({ isHelpDrawerOpen: !state.isHelpDrawerOpen })),
  setHelpDrawerOpen: (open) => set({ isHelpDrawerOpen: open }),
  setTheme: (theme) => set({ theme }),
}));

// Onboarding State
interface OnboardingState {
  hasSeenWelcome: boolean;
  currentStep: number;
  completedSteps: string[];
  setHasSeenWelcome: (seen: boolean) => void;
  setCurrentStep: (step: number) => void;
  markStepComplete: (step: string) => void;
  resetOnboarding: () => void;
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      hasSeenWelcome: false,
      currentStep: 0,
      completedSteps: [],
      setHasSeenWelcome: (seen) => set({ hasSeenWelcome: seen }),
      setCurrentStep: (step) => set({ currentStep: step }),
      markStepComplete: (step) => set((state) => ({
        completedSteps: [...new Set([...state.completedSteps, step])]
      })),
      resetOnboarding: () => set({ hasSeenWelcome: false, currentStep: 0, completedSteps: [] }),
    }),
    { name: 'onboarding-storage' }
  )
);

// Re-export useRBAC hook for convenience
export { useRBAC } from '@/components/onboarding/RBACGuard';

// Role-based permission helper
export const hasPermission = (userRole: UserRole, action: string): boolean => {
  const permissions: Record<UserRole, string[]> = {
    principal: ['view_all', 'edit_all', 'approve', 'generate_ssr', 'manage_users'],
    iqac_coordinator: ['view_all', 'edit_criteria', 'review_narratives', 'generate_ssr', 'assign_tasks'],
    hod: ['view_criterion', 'edit_criterion', 'upload_documents', 'input_data'],
    faculty: ['view_limited', 'input_data', 'upload_documents'],
    accountant: ['view_financial', 'edit_financial', 'upload_financial_docs'],
    cas_admin: ['view_all', 'edit_profile', 'manage_documents', 'support_all'],
  };
  
  return permissions[userRole]?.includes(action) || false;
};
