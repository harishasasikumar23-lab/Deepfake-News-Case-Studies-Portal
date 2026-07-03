import React, { useState, useEffect } from 'react';
import { ToastProvider } from './components/Toast';
import { AuthProvider } from './components/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import News from './pages/News';
import Cases from './pages/Cases';
import Impact from './pages/Impact';
import Forum from './pages/Forum';
import About from './pages/About';
import Admin from './pages/Admin';
import { CaseStudy } from './types';
import { ArrowUp } from 'lucide-react';

function PortalAppContent() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  
  // Auth Modal Controls
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Selected sub-items to pass to specific pages
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  // Scroll to Top visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scrolling to toggle back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update body theme class when changed
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light-theme');
    } else {
      root.classList.remove('light-theme');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenAuthModal = (mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handlePageChange = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Clear sub-items upon switching sections
    setSelectedNewsId(null);
    setSelectedCase(null);
  };

  // Navigating to news detail from any other page
  const handleSelectNews = (newsId: string) => {
    setSelectedNewsId(newsId);
    setCurrentPage('news');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigating to case detail from any other page
  const handleSelectCase = (caseItem: CaseStudy | null) => {
    setSelectedCase(caseItem);
    setCurrentPage('cases');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render Page Router
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            onPageChange={handlePageChange} 
            onSelectNews={handleSelectNews} 
            onSelectCase={handleSelectCase} 
          />
        );
      case 'news':
        return (
          <News 
            selectedId={selectedNewsId} 
            onClearSelectedId={() => setSelectedNewsId(null)} 
            onSelectNews={handleSelectNews}
          />
        );
      case 'cases':
        return (
          <Cases 
            selectedCase={selectedCase} 
            onSelectCase={setSelectedCase} 
          />
        );
      case 'impact':
        return <Impact />;
      case 'forum':
        return <Forum onOpenAuthModal={handleOpenAuthModal} />;
      case 'about':
        return <About />;
      case 'admin':
        return <Admin />;
      default:
        return <Home onPageChange={handlePageChange} onSelectNews={handleSelectNews} onSelectCase={handleSelectCase} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Header Navigation */}
      <Navbar 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
        theme={theme} 
        onToggleTheme={handleToggleTheme}
        onOpenAuthModal={handleOpenAuthModal}
      />

      {/* 2. Main Visual Body */}
      <main className="flex-1 pb-16">
        {renderPage()}
      </main>

      {/* 3. Footer */}
      <Footer onPageChange={handlePageChange} />

      {/* 4. Secure Authentication Modal */}
      <AuthModal 
        isOpen={authModalOpen} 
        onClose={() => setAuthModalOpen(false)} 
        initialMode={authModalMode}
      />

      {/* 5. Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 left-6 z-50 p-3 rounded-full bg-violet-600 hover:bg-violet-500 text-white shadow-xl border border-violet-500/20 hover:scale-115 active:scale-95 transition-all cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-300"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <PortalAppContent />
      </AuthProvider>
    </ToastProvider>
  );
}
