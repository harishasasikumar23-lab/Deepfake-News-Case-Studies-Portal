import React, { useState } from 'react';
import { Shield, Send, Github, Twitter, Linkedin, HelpCircle } from 'lucide-react';
import { useToast } from './Toast';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter your email address', 'warning');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      showToast('Thank you for subscribing to our Newsletter!', 'success');
      setEmail('');
      setLoading(false);
    }, 1000);
  };

  return (
    <footer className="glass-panel mt-20 border-t border-white/5 bg-slate-950/90 text-slate-400 py-12 px-6 sm:px-12 rounded-t-[2rem]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-violet-400 font-display font-bold text-lg">
            <Shield className="w-5 h-5 text-violet-400 glow-accent" />
            <span>DEEPFAKE DETECT</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Leading educational repository tracking real-world artificial intelligence synthetic media and deepfakes. Educating, exploring, and building cognitive security for a digital world.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-violet-800/10 hover:border-violet-500/30 text-slate-400 hover:text-violet-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-violet-800/10 hover:border-violet-500/30 text-slate-400 hover:text-violet-400 transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-violet-800/10 hover:border-violet-500/30 text-slate-400 hover:text-violet-400 transition-colors">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-display">Resources</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li>
              <button onClick={() => onPageChange('news')} className="hover:text-violet-400 transition-colors text-left cursor-pointer">
                Latest Deepfake News
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('cases')} className="hover:text-violet-400 transition-colors text-left cursor-pointer">
                Case Studies Archive
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('impact')} className="hover:text-violet-400 transition-colors text-left cursor-pointer">
                Global Threat Dashboard
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('forum')} className="hover:text-violet-400 transition-colors text-left cursor-pointer">
                Discussion Boards
              </button>
            </li>
          </ul>
        </div>

        {/* Education Links */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-display">Education & Help</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li>
              <button onClick={() => onPageChange('about')} className="hover:text-violet-400 transition-colors text-left cursor-pointer flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 text-violet-500" />
                Frequently Asked Questions
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('about')} className="hover:text-violet-400 transition-colors text-left cursor-pointer">
                What is a Deepfake?
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('about')} className="hover:text-violet-400 transition-colors text-left cursor-pointer">
                Detection Techniques
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('about')} className="hover:text-violet-400 transition-colors text-left cursor-pointer">
                Contact Technical Support
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider font-display">Cognitive Bulletins</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Subscribe to our weekly analysis bulletins to stay informed of emerging synthetic threats and security strategies.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3.5 py-2 w-full rounded-xl bg-slate-900 border border-violet-800/10 focus:border-violet-500/50 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-violet-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white rounded-xl shadow-lg border border-violet-500/20 transition-all flex items-center justify-center cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-900 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 Deepfake Threat & Incident Intelligence Portal. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Designed for Cybersecurity & Cognitive Integrity.</p>
      </div>
    </footer>
  );
}
