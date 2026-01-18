import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { GuestProvider } from "@/hooks/useGuestMode";
import { AppLayout } from "@/components/layout/AppLayout";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Coach from "./pages/Coach";
import Roadmap from "./pages/Roadmap";
import Mentors from "./pages/Mentors";
import Quiz from "./pages/Quiz";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <GuestProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/auth" element={<Auth />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/" element={<AppLayout><Home /></AppLayout>} />
              <Route path="/coach" element={<AppLayout><Coach /></AppLayout>} />
              <Route path="/roadmap" element={<AppLayout><Roadmap /></AppLayout>} />
              <Route path="/mentors" element={<AppLayout><Mentors /></AppLayout>} />
              <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </GuestProvider>
  </QueryClientProvider>
);

export default App;
