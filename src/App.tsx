import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Careers from "./pages/Careers";
import SoftwareDeveloper from "./pages/SoftwareDeveloper";
import DataScientist from "./pages/DataScientist";
import Courses from "./pages/Courses";
import Internships from "./pages/Internships";
import NotFound from "./pages/NotFound";
import Santar from "./pages/Santar";
import { CareerQuestionnaire } from "./components/CareerQuestionnaire";
import { ResultsCard } from "./components/ResultsCard";
import CoursesDetail from "./pages/CoursesDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/careers" element={<Careers />} />
          <Route
            path="/careers/software-developer"
            element={<SoftwareDeveloper />}
          />
          <Route path="/careers/data-scientist" element={<DataScientist />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/suggest/:id" element={<CoursesDetail />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/santar" element={<Santar />} />
          <Route
            path="/career-questionnaire"
            element={<CareerQuestionnaire />}
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
