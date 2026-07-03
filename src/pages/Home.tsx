import React, { useEffect, useState } from 'react';
import { ShieldAlert, TrendingUp, AlertOctagon, Landmark, Radio, Users, Cpu, ArrowRight } from 'lucide-react';
import { NewsItem, CaseStudy } from '../types';

interface HomeProps {
  onPageChange: (page: string) => void;
  onSelectNews: (id: string) => void;
  onSelectCase: (caseItem: CaseStudy) => void;
}

export default function Home({ onPageChange, onSelectNews, onSelectCase }: HomeProps) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [newsRes, casesRes] = await Promise.all([
          fetch('/api/news?limit=3'),
          fetch('/api/cases')
        ]);
        
        if (newsRes.ok && casesRes.ok) {
          const newsData = await newsRes.json();
          const casesData = await casesRes.json();
          setNews(newsData.news);
          setCases(casesData);
        }
      } catch (err) {
        console.error('Error fetching dashboard data', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Compute stats based on loaded cases and news
  const totalCasesCount = cases.length || 4;
  const politicalCasesCount = cases.filter(c => c.category === 'politics').length || 2;
  const celebrityCasesCount = cases.filter(c => c.category === 'celebrities').length || 1;
  const scamCasesCount = cases.filter(c => c.category === 'finance').length || 1;

  const stats = [
    { label: 'Total Tracked Incidents', value: totalCasesCount, icon: <AlertOctagon className="w-5 h-5 text-violet-400" />, desc: 'Real-world indexed cases' },
    { label: 'Political Manipulation', value: politicalCasesCount, icon: <Landmark className="w-5 h-5 text-indigo-400" />, desc: 'Elections & propaganda' },
    { label: 'Celebrity & Identity', value: celebrityCasesCount, icon: <Users className="w-5 h-5 text-fuchsia-400" />, desc: 'Endorsements & fake media' },
    { label: 'Financial Fraud & Scams', value: scamCasesCount, icon: <Cpu className="w-5 h-5 text-rose-400" />, desc: 'Voice clones & wire transfers' },
  ];

  const featuredCase = cases.find(c => c.id === 'case_2') || cases[0];

  return (
    <div className="flex flex-col gap-16 px-4 sm:px-6 max-w-7xl mx-auto py-10">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-violet-800/20 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/40 p-8 sm:p-12 md:p-16 flex flex-col md:flex-row items-center gap-10">
        
        {/* Animated ambient circles */}
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />

        <div className="flex-1 flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-950/50 border border-violet-500/20 text-xs font-semibold text-violet-300 w-fit">
            <Radio className="w-3.5 h-3.5 animate-pulse text-violet-400" />
            SYNTHETIC MEDIA INTELLIGENCE PORTAL
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-tight">
            Spot the{' '}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-500 bg-clip-text text-transparent">
              Deepfake
            </span>
            ,<br />
            Secure the{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Truth
            </span>
            .
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg">
            An open database tracking AI-cloned voices, face swaps, and deep learning media manipulation across politics, global finance, social media, and business.
          </p>
          <div className="flex flex-wrap gap-4 mt-2">
            <button
              onClick={() => onPageChange('news')}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm rounded-xl shadow-lg border border-violet-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              Analyze Latest News
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange('cases')}
              className="px-6 py-3 bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-violet-800/20 text-sm font-medium rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
            >
              Examine Case Studies
            </button>
          </div>
        </div>

        {/* Visual Graphic Representation */}
        <div className="flex-1 flex justify-center items-center relative">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl border border-violet-800/20 bg-slate-900/40 backdrop-blur-md p-6 flex flex-col items-center justify-center gap-4 shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Hologram lines overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0)_95%,rgba(139,92,246,0.1)_95%)] bg-[length:100%_15px] pointer-events-none" />

            <ShieldAlert className="w-16 h-16 text-violet-500 animate-bounce glow-accent" />
            <div className="text-center">
              <h3 className="text-lg font-display font-semibold text-slate-100">Cognitive Shield Active</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-[200px]">Indexing media anomalies and AI vector footprints across global channels.</p>
            </div>
            
            <div className="mt-2 text-[10px] font-mono bg-slate-950/90 border border-violet-800/15 px-3 py-1.5 rounded-md text-violet-400">
              [SYSTEM_INTEGRITY_INDEX: 99.8%]
            </div>
          </div>
        </div>
      </section>

      {/* 2. Statistics Section */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-display font-bold text-slate-100 tracking-tight">Incidents At A Glance</h2>
          <p className="text-xs text-slate-400">Continuous telemetry tracking and categorizing synthetic media threat vectors globally.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="glass-panel p-6 flex flex-col gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/5 rounded-bl-full pointer-events-none transition-all group-hover:scale-125" />
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{stat.label}</span>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5">{stat.icon}</div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-display font-bold text-slate-100">{stat.value}</span>
                <span className="text-[10px] text-slate-500">{stat.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Case of the Week */}
      {featuredCase && (
        <section className="glass-panel p-6 sm:p-10 flex flex-col lg:flex-row gap-8 items-center bg-slate-950/40 relative">
          <div className="absolute top-4 right-4 px-3 py-1 rounded-md bg-rose-950/50 border border-rose-900/30 text-[10px] font-mono text-rose-300 uppercase font-semibold">
            Featured Case of the Week
          </div>
          
          <div className="flex-1 flex flex-col gap-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">{featuredCase.category} Security Alert</span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-100 tracking-tight leading-snug">
              {featuredCase.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {featuredCase.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {featuredCase.technologyUsed.map((tech, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded bg-slate-900 border border-violet-800/20 text-[10px] font-mono text-slate-300">
                  {tech}
                </span>
              ))}
            </div>

            <button
              onClick={() => onSelectCase(featuredCase)}
              className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-violet-300 hover:underline w-fit cursor-pointer"
            >
              Analyze Full Timeline & Lessons
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-full lg:w-[380px] h-[240px] rounded-xl overflow-hidden border border-white/5 shadow-2xl relative">
            <img 
              src={featuredCase.imageUrl} 
              alt={featuredCase.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
          </div>
        </section>
      )}

      {/* 4. Latest News Headlines Preview */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-display font-bold text-slate-100 tracking-tight">Latest Intelligence Headlines</h2>
            <p className="text-xs text-slate-400">Global alerts on cognitive manipulation and deep learning forensics.</p>
          </div>
          <button
            onClick={() => onPageChange('news')}
            className="flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 hover:underline cursor-pointer"
          >
            All News Articles
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-panel p-5 h-64 flex items-center justify-center cyber-pulse-animation">
                <span className="text-xs text-slate-500 font-mono">LOADING_TELEMETRY...</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {news.map((item) => (
              <div key={item.id} className="glass-panel flex flex-col overflow-hidden group bg-slate-900/40 hover:scale-[1.01] transition-all">
                {/* Image */}
                <div className="h-44 overflow-hidden border-b border-white/5 relative">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-950/90 text-[9px] font-mono text-violet-400 uppercase tracking-wider font-semibold border border-violet-800/20">
                    {item.category}
                  </div>
                </div>

                {/* Body */}
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <span className="text-[10px] font-mono text-slate-500">
                    {new Date(item.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <h3 className="font-display font-bold text-slate-200 text-sm sm:text-base tracking-tight leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  <button
                    onClick={() => onSelectNews(item.id)}
                    className="mt-auto pt-3 border-t border-slate-900 flex items-center gap-1.5 text-xs font-semibold text-violet-400 hover:text-violet-300 cursor-pointer"
                  >
                    Investigate Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
