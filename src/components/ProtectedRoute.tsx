import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

export function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // Check if user has taken the quiz.
  // We check localStorage for demo/guest mode, and soon we will check profile data for auth users.
  const hasQuizAnswers = localStorage.getItem('quizAnswers') !== null;
  // TODO: Add strict backend profile check here later for logged-in users

  if (!hasQuizAnswers) {
    return <Navigate to="/quiz" replace />;
  }

  return <Outlet />;
}
