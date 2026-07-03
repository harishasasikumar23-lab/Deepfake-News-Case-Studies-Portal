import React, { useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { AlertCircle, TrendingUp, ShieldCheck, Gauge, CheckSquare } from 'lucide-react';

export default function Impact() {
  const [riskAnswers, setRiskAnswers] = useState({
    irregularMouth: false,
    unnaturalBlinking: false,
    strangeShadows: false,
    metallicVoice: false,
    staticBackground: false,
    unusualContext: false,
  });

  const handleCheckboxChange = (key: keyof typeof riskAnswers) => {
    setRiskAnswers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Compute calculated risk score
  const selectedCount = Object.values(riskAnswers).filter(Boolean).length;
  let computedRisk = 'LOW';
  let computedRiskColor = 'text-green-400 border-green-900/30 bg-green-950/20';
  if (selectedCount >= 5) {
    computedRisk = 'CRITICAL';
    computedRiskColor = 'text-rose-500 border-rose-950/50 bg-rose-950/40';
  } else if (selectedCount >= 3) {
    computedRisk = 'HIGH';
    computedRiskColor = 'text-amber-500 border-amber-950/40 bg-amber-950/30';
  } else if (selectedCount >= 1) {
    computedRisk = 'MEDIUM';
    computedRiskColor = 'text-yellow-400 border-yellow-950/30 bg-yellow-950/20';
  }

  // Sample analytical dataset
  const sectorData = [
    { name: 'Politics & Elections', value: 35, color: '#6366f1' }, // Indigo
    { name: 'Corporate & Business', value: 25, color: '#8b5cf6' }, // Violet
    { name: 'Celebrity Likeness', value: 20, color: '#ec4899' }, // Pink
    { name: 'Financial Fraud', value: 15, color: '#f43f5e' }, // Rose
    { name: 'Academic & Social', value: 5, color: '#eab308' }, // Amber
  ];

  const trendData = [
    { year: '2021', 'Voice Clones': 120, 'Video Face-swaps': 80, 'Biometric Bypass': 15 },
    { year: '2022', 'Voice Clones': 340, 'Video Face-swaps': 190, 'Biometric Bypass': 45 },
    { year: '2023', 'Voice Clones': 890, 'Video Face-swaps': 410, 'Biometric Bypass': 110 },
    { year: '2024', 'Voice Clones': 2100, 'Video Face-swaps': 980, 'Biometric Bypass': 380 },
    { year: '2025', 'Voice Clones': 4600, 'Video Face-swaps': 2400, 'Biometric Bypass': 950 },
    { year: '2026', 'Voice Clones': 8500, 'Video Face-swaps': 5600, 'Biometric Bypass': 2100 },
  ];

  const riskSectors = [
    { industry: 'Elections & Democracy', impact: 'Critical', desc: 'Discrediting candidates, fake speeches, altering voter preferences during final pre-poll embargo.' },
    { industry: 'Corporate Security', impact: 'High', desc: 'Social-engineering CFO voice loops, authorized wiring overrides, fraudulent executive board loops.' },
    { industry: 'Identity & Extortion', impact: 'High', desc: 'Facial swap defamation targeting individuals, unauthorized brand promotion scams.' },
    { industry: 'Retail & Consumer Banking', impact: 'Medium', desc: 'Voice biometric banking logins bypass, identity spoofing for new loan accounts creation.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-12">
      
      {/* Title */}
      <div className="flex flex-col gap-2 border-b border-slate-900 pb-8">
        <h1 className="text-3xl font-display font-bold text-slate-100 tracking-tight">Threat Intelligence Analytics</h1>
        <p className="text-xs text-slate-400">Interactive statistical overview mapping generative AI manipulation, sector exposure, and risk indexes.</p>
      </div>

      {/* Analytics Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Sector Pie Chart */}
        <div className="glass-panel p-6 bg-slate-900/30 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-violet-400" />
            <h3 className="font-display font-bold text-slate-200">Incident Distribution by Sector</h3>
          </div>
          
          <div className="h-[280px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: '#0f172a', 
                    border: '1px solid rgba(139,92,246,0.2)', 
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: '#f3f4f6'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Color Indicators Legend */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            {sectorData.map((sec, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sec.color }} />
                <span className="text-[10px] font-mono text-slate-400">{sec.name} ({sec.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Global Trend Bar Chart */}
        <div className="glass-panel p-6 bg-slate-900/30 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-violet-400" />
            <h3 className="font-display font-bold text-slate-200">Yearly Incident Volume Growth</h3>
          </div>
          
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <XAxis dataKey="year" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ 
                    background: '#0f172a', 
                    border: '1px solid rgba(139,92,246,0.2)', 
                    borderRadius: '8px',
                    fontSize: '11px'
                  }}
                />
                <Legend iconSize={8} wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Bar dataKey="Voice Clones" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Video Face-swaps" fill="#ec4899" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Biometric Bypass" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Threat Matrices & Risk self-assessment */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Industry Severity metrics */}
        <div className="lg:col-span-2 glass-panel p-6 bg-slate-900/30 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-violet-400" />
            <h3 className="font-display font-bold text-slate-200">Critical Vectors Severity Matrix</h3>
          </div>

          <div className="flex flex-col gap-4">
            {riskSectors.map((sec, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-900 bg-slate-950/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex flex-col gap-1 max-w-md">
                  <span className="text-xs font-semibold text-slate-200 font-display">{sec.industry}</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{sec.desc}</p>
                </div>
                <span className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase ${
                  sec.impact === 'Critical' ? 'bg-rose-950/50 text-rose-400 border border-rose-900/30' :
                  sec.impact === 'High' ? 'bg-amber-950/50 text-amber-400 border border-amber-900/30' :
                  'bg-yellow-950/50 text-yellow-400 border border-yellow-900/30'
                }`}>
                  {sec.impact} Threat
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Media Anomalies Checklist Tool */}
        <div className="glass-panel p-6 bg-slate-900/30 flex flex-col gap-4 justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-violet-400" />
              <h3 className="font-display font-bold text-slate-200">Media Anomaly Inspector</h3>
            </div>
            <p className="text-[10px] text-slate-500">Run a fast forensic assessment on any suspicious media files by checking indicators.</p>
          </div>

          {/* Checklist */}
          <div className="flex flex-col gap-3 my-4">
            <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={riskAnswers.irregularMouth} 
                onChange={() => handleCheckboxChange('irregularMouth')}
                className="mt-0.5 rounded border-violet-900 text-violet-600 focus:ring-violet-500/50 bg-slate-950"
              />
              <span>Mouth movements are not fully synchronized with voice audio</span>
            </label>
            <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={riskAnswers.unnaturalBlinking} 
                onChange={() => handleCheckboxChange('unnaturalBlinking')}
                className="mt-0.5 rounded border-violet-900 text-violet-600 focus:ring-violet-500/50 bg-slate-950"
              />
              <span>The speaker blinks very rarely or in an irregular pattern</span>
            </label>
            <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={riskAnswers.strangeShadows} 
                onChange={() => handleCheckboxChange('strangeShadows')}
                className="mt-0.5 rounded border-violet-900 text-violet-600 focus:ring-violet-500/50 bg-slate-950"
              />
              <span>Glares or double-shadows exist around the eyes and neck</span>
            </label>
            <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={riskAnswers.metallicVoice} 
                onChange={() => handleCheckboxChange('metallicVoice')}
                className="mt-0.5 rounded border-violet-900 text-violet-600 focus:ring-violet-500/50 bg-slate-950"
              />
              <span>Voice sounds robotic or has tiny mechanical static pops</span>
            </label>
            <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={riskAnswers.staticBackground} 
                onChange={() => handleCheckboxChange('staticBackground')}
                className="mt-0.5 rounded border-violet-900 text-violet-600 focus:ring-violet-500/50 bg-slate-950"
              />
              <span>Background elements show strange blur or pixel artifacts</span>
            </label>
            <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer select-none">
              <input 
                type="checkbox" 
                checked={riskAnswers.unusualContext} 
                onChange={() => handleCheckboxChange('unusualContext')}
                className="mt-0.5 rounded border-violet-900 text-violet-600 focus:ring-violet-500/50 bg-slate-950"
              />
              <span>The content asks for confidential actions or wiring funds</span>
            </label>
          </div>

          {/* Results indicator */}
          <div className={`p-4 rounded-xl border text-center flex flex-col gap-1 transition-all ${computedRiskColor}`}>
            <span className="text-[9px] font-mono font-semibold tracking-widest uppercase text-slate-400">Calculated Media Risk</span>
            <span className="text-xl font-display font-extrabold tracking-wide">{computedRisk}</span>
            <span className="text-[9px] text-slate-400 mt-1">
              {selectedCount === 0 ? 'Check criteria to compute safety index.' : `Matches ${selectedCount} critical anomaly indices.`}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
