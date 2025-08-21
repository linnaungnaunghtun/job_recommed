import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import ProfileEditor from "./components/ProfileEditor";
import ProtectedRoute from "./components/ProtectedRoute";
import Careers from "./pages/Careers";
import SoftwareDeveloper from "./pages/SoftwareDeveloper";
import DataScientist from "./pages/DataScientist";
import Courses from "./pages/Courses";
import Internships from "./pages/Internships";
import Santar from "./pages/Santar";
import { CareerQuestionnaire } from "./components/CareerQuestionnaire";
import CoursesDetail from "./pages/CoursesDetail";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfileEditor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/careers"
              element={
                <ProtectedRoute>
                  <Careers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/careers/software-developer"
              element={
                <ProtectedRoute>
                  <SoftwareDeveloper />
                </ProtectedRoute>
              }
            />
            <Route
              path="/careers/data-scientist"
              element={
                <ProtectedRoute>
                  <DataScientist />
                </ProtectedRoute>
              }
            />
          
           
            <Route
              path="/courses"
              element={
                <ProtectedRoute>
                  <Courses />
                </ProtectedRoute>
              }
            />
            <Route
              path="/suggest/:id"
              element={
                <ProtectedRoute>
                  <CoursesDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/internships"
              element={
                <ProtectedRoute>
                  <Internships />
                </ProtectedRoute>
              }
            />
            <Route
              path="/santar"
              element={
                <ProtectedRoute>
                  <Santar />
                </ProtectedRoute>
              }
            />
            <Route
              path="/career-questionnaire"
              element={
                <ProtectedRoute>
                  <CareerQuestionnaire />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
