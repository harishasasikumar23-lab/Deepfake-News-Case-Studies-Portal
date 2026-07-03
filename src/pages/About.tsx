import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ShieldAlert, Cpu, CheckCircle, Send, Users, ArrowRight } from 'lucide-react';
import { useToast } from '../components/Toast';

export default function About() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Report Suspected Deepfake');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const { showToast } = useToast();

  const faqs = [
    {
      q: "What is a deepfake?",
      a: "A deepfake is synthetic media (video, audio, or image) in which a person's likeness or voice is replaced with someone else's using advanced deep generative AI models (such as Generative Adversarial Networks or GANs, and diffusion autoencoders)."
    },
    {
      q: "How are deepfake voice clones created?",
      a: "Voice clones are made by training an AI model on recorded speech segments of a target speaker. Modern voice-cloning algorithms require as little as 3 seconds of high-fidelity audio to replicate accents, pitch, breathing cadences, and pronunciation patterns with high accuracy."
    },
    {
      q: "What is the C2PA standard?",
      a: "The C2PA (Coalition for Content Provenance and Authenticity) is an open industry standard that binds cryptographic metadata to digital media files. It establishes content provenance, showing exactly where a file originated and whether it has been altered or synthesised by AI."
    },
    {
      q: "How can I protect my organization from deepfake wire fraud?",
      a: "Enforce strict multi-channel, out-of-band verification procedures for any significant financial transfer. Employees must verify requests using pre-arranged secret validation questions or secondary, offline confirmation channels."
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast('Please fill out all contact fields', 'warning');
      return;
    }

    setSending(true);
    setTimeout(() => {
      showToast('Your security incident report has been securely transmitted. Analysts will review details shortly.', 'success');
      setName('');
      setEmail('');
      setMessage('');
      setSending(false);
    }, 1200);
  };

  const detectionSteps = [
    {
      title: 'Analyze Spectral Waveforms',
      desc: 'Look for tiny mechanical popping noises, lack of natural breathing patterns, or perfect audio loops in suspect voice calls.',
      icon: <Cpu className="w-5 h-5 text-violet-400" />
    },
    {
      title: 'Investigate Facial Blends',
      desc: 'Check margins of the ears, throat, and hairline. AI overlays frequently struggle to blend complex hair textures or maintain realistic lighting gradients.',
      icon: <ShieldAlert className="w-5 h-5 text-indigo-400" />
    },
    {
      title: 'Deploy Cryptographic Verification',
      desc: 'Advocate for digital signatures (C2PA) and metadata audits. Relying on digital proof of origin is the most durable solution.',
      icon: <CheckCircle className="w-5 h-5 text-fuchsia-400" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-16">
      
      {/* 1. Header & Education */}
      <section className="flex flex-col gap-8 border-b border-slate-900 pb-12">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">Educational Intelligence</span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-100 tracking-tight">Understanding Synthetic Media</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            As generative AI matures, deepfakes pose critical cognitive security threats to elections, financial networks, and personal privacy. Education is our first line of defense.
          </p>
        </div>

        {/* 3 Steps Visual Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          {detectionSteps.map((step, i) => (
            <div key={i} className="glass-panel p-6 bg-slate-900/30 flex flex-col gap-4">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-violet-800/15 w-fit">
                {step.icon}
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-display font-bold text-slate-200 text-sm sm:text-base">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. FAQ Accordion & Incident Response Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* FAQ Toggles */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-display font-bold text-slate-100 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-violet-500" />
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-400">Quick-reference concepts explaining synthetic threat management.</p>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx} 
                  className="rounded-xl border border-slate-900 bg-slate-950/40 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-violet-400" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-slate-400 leading-relaxed border-t border-slate-900/30 font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Incident Form */}
        <section className="glass-panel p-6 sm:p-8 bg-slate-900/40 border-violet-800/10 flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xl font-display font-bold text-slate-100">Report Suspected Deepfake</h2>
            <p className="text-xs text-slate-400">Transmit a suspicious URL, audio loop, or video for analyst forensic verification.</p>
          </div>

          <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Inspector Miller"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3 py-2 bg-slate-950 border border-violet-800/10 focus:border-violet-500/50 text-xs text-slate-300 focus:outline-none rounded-lg"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Your Email</label>
                <input
                  type="email"
                  placeholder="miller@agency.gov"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3 py-2 bg-slate-950 border border-violet-800/10 focus:border-violet-500/50 text-xs text-slate-300 focus:outline-none rounded-lg"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-violet-800/10 focus:border-violet-500/50 text-xs text-slate-300 focus:outline-none rounded-lg"
              >
                <option value="Report Suspected Deepfake">Report Suspected Deepfake</option>
                <option value="Forensic API Access">Forensic API Access Requests</option>
                <option value="Corporate Security Training">Corporate Security Training</option>
                <option value="Other Technical Inquiries">Other Technical Inquiries</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Incident Details & Suspicious URLs</label>
              <textarea
                placeholder="Describe visual/audio anomalies, include hosting URLs, context and technology used if known..."
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-violet-800/10 focus:border-violet-500/50 text-xs text-slate-300 focus:outline-none rounded-lg font-sans"
                required
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-medium text-xs rounded-xl shadow-lg border border-violet-500/20 transition-all cursor-pointer hover:scale-[1.01]"
            >
              {sending ? 'Transmitting details...' : 'Submit Security Incident'}
              {!sending && <Send className="w-3.5 h-3.5" />}
            </button>
          </form>
        </section>

      </div>

    </div>
  );
}
