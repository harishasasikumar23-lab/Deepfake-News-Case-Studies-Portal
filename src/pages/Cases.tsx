import React, { useEffect, useState } from 'react';
import { Landmark, Users, Cpu, Radio, ShieldAlert, ArrowLeft, Calendar, HelpCircle } from 'lucide-react';
import { CaseStudy } from '../types';

interface CasesProps {
  selectedCase: CaseStudy | null;
  onSelectCase: (caseItem: CaseStudy | null) => void;
}

export default function Cases({ selectedCase, onSelectCase }: CasesProps) {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<'all' | 'politics' | 'celebrities' | 'finance' | 'social_media'>('all');

  useEffect(() => {
    async function loadCases() {
      try {
        const response = await fetch('/api/cases');
        if (response.ok) {
          const data = await response.json();
          setCases(data);
        }
      } catch (err) {
        console.error('Error fetching cases', err);
      } finally {
        setLoading(false);
      }
    }
    loadCases();
  }, []);

  const categories = [
    { id: 'all', label: 'All Cases', icon: <Radio className="w-4 h-4" /> },
    { id: 'politics', label: 'Politics', icon: <Landmark className="w-4 h-4" /> },
    { id: 'celebrities', label: 'Celebrities', icon: <Users className="w-4 h-4" /> },
    { id: 'finance', label: 'Financial Scams', icon: <Cpu className="w-4 h-4" /> },
    { id: 'social_media', label: 'Social Media', icon: <ShieldAlert className="w-4 h-4" /> }
  ];

  const filteredCases = category === 'all' 
    ? cases 
    : cases.filter(c => c.category === category);

  // If a single case is selected, render a deep dive timeline forensic view
  if (selectedCase) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-5">
        
        {/* Back navigation */}
        <button
          onClick={() => onSelectCase(null)}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer mr-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Case Studies Archive
        </button>

        {/* Header Block */}
        <div className="flex flex-col gap-4">
          <span className="px-3 py-1 bg-violet-950/50 border border-violet-500/20 text-xs font-mono text-violet-300 uppercase font-semibold tracking-wider rounded-md w-fit">
            {selectedCase.category} Investigation
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-100 tracking-tight leading-tight">
            {selectedCase.title}
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {selectedCase.description}
          </p>
        </div>

        {/* Featured Case Header Image */}
        <div className="rounded-2xl border border-white/5 overflow-hidden h-64 sm:h-80 w-full shadow-2xl">
          <img 
            src={selectedCase.imageUrl} 
            alt={selectedCase.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Two-Column Investigation specs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
          
          {/* Timeline - Left Column */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <h3 className="text-lg font-display font-bold text-slate-200 border-b border-slate-900 pb-2">
              Forensic Event Timeline
            </h3>

            {/* Vertical timeline */}
            <div className="relative pl-6 border-l border-violet-800/30 flex flex-col gap-6 ml-2">
              {selectedCase.timeline.map((event, idx) => (
                <div key={idx} className="relative">
                  {/* Glowing dot */}
                  <span className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-violet-500 border border-violet-400 glow-accent shadow-lg" />
                  
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-mono font-semibold text-violet-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-violet-500" />
                      {event.time}
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{event.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology & Lessons - Right Column */}
          <div className="flex flex-col gap-6">
            <div className="glass-panel p-5 bg-slate-950/40 flex flex-col gap-4">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Attack Vector (Tech)</h4>
              <div className="flex flex-wrap gap-2">
                {selectedCase.technologyUsed.map((tech, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded bg-slate-900 border border-violet-800/20 text-[10px] font-mono text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel p-5 bg-slate-950/40 flex flex-col gap-2.5">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-rose-400">Security Consequences</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedCase.consequences}</p>
            </div>

            <div className="glass-panel p-5 bg-violet-950/10 border-violet-800/20 flex flex-col gap-2.5">
              <h4 className="text-xs font-semibold text-violet-400 uppercase tracking-wider">Strategic Defense Lessons</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedCase.lessonsLearned}</p>
            </div>
          </div>

        </div>

      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-10">
      
      {/* Page Title */}
      <div className="flex flex-col gap-2 border-b border-slate-900 pb-8">
        <h1 className="text-3xl font-display font-bold text-slate-100 tracking-tight">Forensic Case Library</h1>
        <p className="text-xs text-slate-400">Detailed structural timelines and countermeasures of historic deepfake attack campaigns.</p>
      </div>

      {/* Categories Toolbar */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id as any)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
              category === cat.id
                ? 'bg-violet-600 border-violet-500 text-white shadow-lg'
                : 'bg-slate-900 border-violet-900/10 text-slate-300 hover:text-white'
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="glass-panel p-5 h-72 flex items-center justify-center cyber-pulse-animation">
              <span className="text-xs text-slate-500 font-mono">RETRIEVING_CASE_DOSSIER...</span>
            </div>
          ))}
        </div>
      ) : filteredCases.length === 0 ? (
        <div className="glass-panel p-16 text-center">
          <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-slate-200 font-semibold font-display text-lg">No cases found</h3>
          <p className="text-slate-400 text-xs mt-1">Check back later for newly verified incidents.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCases.map((caseItem) => (
            <div key={caseItem.id} className="glass-panel flex flex-col overflow-hidden bg-slate-900/40 hover:scale-[1.01] transition-all group">
              
              {/* Media image and category badge */}
              <div className="h-48 overflow-hidden relative border-b border-white/5">
                <img 
                  src={caseItem.imageUrl} 
                  alt={caseItem.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-950/90 text-[9px] font-mono text-violet-400 uppercase tracking-wider border border-violet-800/20 font-semibold">
                  {caseItem.category}
                </span>
              </div>

              {/* Data payload */}
              <div className="p-6 flex flex-col flex-1 gap-4">
                <h3 className="text-lg font-display font-bold text-slate-200 tracking-tight leading-snug line-clamp-1">
                  {caseItem.title}
                </h3>
                
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {caseItem.description}
                </p>

                {/* Micro tech chips */}
                <div className="flex flex-wrap gap-1.5">
                  {caseItem.technologyUsed.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-950 border border-violet-800/10 text-[9px] font-mono text-slate-400">
                      {tech}
                    </span>
                  ))}
                  {caseItem.technologyUsed.length > 3 && (
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-violet-800/10 text-[9px] font-mono text-slate-500">
                      +{caseItem.technologyUsed.length - 3}
                    </span>
                  )}
                </div>

                {/* Footer action */}
                <div className="mt-auto pt-4 border-t border-slate-900 flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-500">
                    {caseItem.timeline.length} CRITICAL_MILESTONES
                  </span>
                  <button
                    onClick={() => onSelectCase(caseItem)}
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300 hover:underline cursor-pointer"
                  >
                    Examine Timeline &rarr;
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
