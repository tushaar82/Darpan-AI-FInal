import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { useAuthStore } from '@/store';
import { WelcomeModal } from '@/components/onboarding';
import { MainLayout } from '@/components/layout/MainLayout';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { CriteriaPage } from '@/pages/CriteriaPage';
import { DocumentsPage } from '@/pages/DocumentsPage';
import { ScoreSimulatorPage } from '@/pages/ScoreSimulatorPage';
import { SSRPage } from '@/pages/SSRPage';
import { DVVPage } from '@/pages/DVVPage';
import { AQARPage } from '@/pages/AQARPage';
import { PeerPrepPage } from '@/pages/PeerPrepPage';
import { TasksPage } from '@/pages/TasksPage';
import { UsersPage } from '@/pages/UsersPage';
import { AnalyticsPage } from '@/pages/AnalyticsPage';
import { BulkOperationsPage } from '@/pages/BulkOperationsPage';
import { AuditTrailPage } from '@/pages/AuditTrailPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { ReviewPage } from '@/pages/ReviewPage';
import { IQACPage } from '@/pages/IQACPage';
import { FacultyPage } from '@/pages/FacultyPage';
import { FeedbackPage } from '@/pages/FeedbackPage';
import { ResearchPage } from '@/pages/ResearchPage';
import { InfrastructurePage } from '@/pages/InfrastructurePage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

// Public Route Component (redirects to dashboard if authenticated)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <WelcomeModal />
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/" 
            element={
              <PublicRoute>
                <LandingPage />
              </PublicRoute>
            } 
          />
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            } 
          />

          {/* Protected Routes */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="criteria" element={<CriteriaPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="score-simulator" element={<ScoreSimulatorPage />} />
            <Route path="ssr" element={<SSRPage />} />
            <Route path="dvv" element={<DVVPage />} />
            <Route path="aqar" element={<AQARPage />} />
            <Route path="peer-prep" element={<PeerPrepPage />} />
            <Route path="tasks" element={<TasksPage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="bulk-operations" element={<BulkOperationsPage />} />
            <Route path="audit-trail" element={<AuditTrailPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="review" element={<ReviewPage />} />
            <Route path="iqac" element={<IQACPage />} />
            <Route path="faculty" element={<FacultyPage />} />
            <Route path="feedback" element={<FeedbackPage />} />
            <Route path="research" element={<ResearchPage />} />
            <Route path="infrastructure" element={<InfrastructurePage />} />
          </Route>

          {/* Catch all - redirect to landing */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}

export default App;
