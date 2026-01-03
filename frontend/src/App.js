import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { SidebarProvider } from "@/contexts/SidebarContext";
import { Layout } from "@/components/layout/Layout";
import { Home } from "@/pages/Home";
import { Watch } from "@/pages/Watch";
import { ThemeProvider } from "@/components/theme-provider"

// Scroll to top component
const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <SidebarProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/watch/:id" element={<Watch />} />
                  <Route path="/channel/:name" element={<div className="p-8 text-center text-xl">Channel Page (Coming Soon)</div>} />
                  <Route path="*" element={<div className="p-8 text-center text-xl">404 - Not Found</div>} />
                </Routes>
            </Layout>
          </BrowserRouter>
        </SidebarProvider>
    </ThemeProvider>
  );
}

export default App;
