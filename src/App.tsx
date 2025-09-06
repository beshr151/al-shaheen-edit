import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import RootSEO from "@/seo/RootSEO";

// Arabic pages (default)
import Home from "./pages/Home";
import Solutions from "./pages/Solutions";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Thanks from "./pages/Thanks";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import DNSInstructions from "./pages/DNSInstructions";
import AdminMedia from "./pages/AdminMedia";
import NotFound from "./pages/NotFound";

// English pages
import HomeEN from "./pages/en/Home";
import SolutionsEN from "./pages/en/Solutions";
import PortfolioEN from "./pages/en/Portfolio";
import AboutEN from "./pages/en/About";
import ContactEN from "./pages/en/Contact";

function App() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RootSEO />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Arabic routes (default) */}
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/thanks" element={<Thanks />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/dns-instructions" element={<DNSInstructions />} />
            
            {/* Admin routes (dev-only) - DISABLED FOR SECURITY */}
            {/* <Route path="/admin/media" element={<AdminMedia />} /> */}

            {/* English routes */}
            <Route path="/en" element={<HomeEN />} />
            <Route path="/en/solutions" element={<SolutionsEN />} />
            <Route path="/en/portfolio" element={<PortfolioEN />} />
            <Route path="/en/about" element={<AboutEN />} />
            <Route path="/en/contact" element={<ContactEN />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
