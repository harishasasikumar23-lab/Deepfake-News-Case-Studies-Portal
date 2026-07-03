import React, { useState } from 'react';
import { Shield, Menu, X, Sun, Moon, LogOut, User as UserIcon, Lock } from 'lucide-react';
import { useAuth } from './AuthContext';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenAuthModal: (mode: 'login' | 'register') => void;
}

export default function Navbar({
  currentPage,
  onPageChange,
  theme,
  onToggleTheme,
  onOpenAuthModal
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'news', label: 'Latest News' },
    { id: 'cases', label: 'Famous Cases' },
    { id: 'impact', label: 'Impact Analysis' },
    { id: 'forum', label: 'Discussion Forum' },
    { id: 'about', label: 'About & FAQ' },
  ];

  const handleLinkClick = (pageId: string) => {
    onPageChange(pageId);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/5 bg-slate-950/80 backdrop-blur-md px-4 py-3 sm:px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 text-violet-400 font-display font-bold text-lg sm:text-xl tracking-tight hover:opacity-90 transition-opacity"
        >
          <div className="p-2 rounded-lg bg-violet-950/50 border border-violet-800/30">
            <Shield className="w-5 h-5 text-violet-400 glow-accent" />
          </div>
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
            DEEPFAKE DETECT
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-sm font-medium transition-colors cursor-pointer ${
                currentPage === link.id
                  ? 'text-violet-400'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}

          {/* Admin link */}
          {isAdmin && (
            <button
              onClick={() => handleLinkClick('admin')}
              className={`flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer px-2.5 py-1 rounded-md border border-violet-800/30 bg-violet-950/20 ${
                currentPage === 'admin'
                  ? 'text-fuchsia-400 border-fuchsia-500/50'
                  : 'text-violet-300 hover:text-violet-200'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              Admin Panel
            </button>
          )}
        </div>

        {/* Action Controls */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-slate-900 border border-violet-900/10 text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-violet-400" />}
          </button>

          {/* User Section */}
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-violet-800/20 text-sm font-medium">
                <UserIcon className="w-3.5 h-3.5 text-violet-400" />
                <span className="text-slate-200">{user.username}</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-red-950/30 hover:bg-red-950/50 text-red-300 border border-red-900/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuthModal('login')}
                className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuthModal('register')}
                className="text-sm font-medium bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white px-4 py-2 rounded-xl shadow-lg border border-violet-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                Register
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu and controls button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-slate-900 border border-violet-900/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-violet-400" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-violet-900/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Open Drawer */}
      {isOpen && (
        <div className="lg:hidden mt-3 p-4 rounded-xl bg-slate-950 border border-violet-800/10 flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`text-left text-sm py-2 font-medium transition-colors cursor-pointer ${
                currentPage === link.id
                  ? 'text-violet-400 pl-2 border-l-2 border-violet-500'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}

          {isAdmin && (
            <button
              onClick={() => handleLinkClick('admin')}
              className={`text-left text-sm py-2 font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                currentPage === 'admin'
                  ? 'text-fuchsia-400 pl-2 border-l-2 border-fuchsia-500'
                  : 'text-violet-300 hover:text-violet-200'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              Admin Panel
            </button>
          )}

          <div className="border-t border-slate-900 pt-3 flex flex-col gap-2">
            {user ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 text-sm font-medium self-start">
                  <UserIcon className="w-3.5 h-3.5 text-violet-400" />
                  <span className="text-slate-300">{user.username}</span>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-red-950/30 hover:bg-red-950/50 text-red-300 border border-red-900/30 transition-all self-start cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onOpenAuthModal('login');
                    setIsOpen(false);
                  }}
                  className="w-full text-center text-sm font-medium text-slate-300 hover:text-white py-2 border border-slate-900 rounded-xl cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    onOpenAuthModal('register');
                    setIsOpen(false);
                  }}
                  className="w-full text-center text-sm font-medium bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-2 rounded-xl cursor-pointer"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
