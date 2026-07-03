import React, { useEffect, useState } from 'react';
import { useAuth } from '../components/AuthContext';
import { useToast } from '../components/Toast';
import { 
  ShieldAlert, Settings, Layout, Newspaper, Users, AlertTriangle, Cpu, Radio, Plus, Trash, Edit, CheckSquare, Loader, ListCollapse 
} from 'lucide-react';
import { NewsItem, CaseStudy, User, Report } from '../types';

export default function Admin() {
  const { user, token, isAdmin, login } = useAuth();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'analytics' | 'news' | 'cases' | 'users' | 'reports'>('analytics');
  const [loading, setLoading] = useState(false);

  // Analytics Metrics State
  const [metrics, setMetrics] = useState<any>(null);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  // News Manager State
  const [news, setNews] = useState<NewsItem[]>([]);
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState('politics');
  const [newsDesc, setNewsDesc] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImageUrl, setNewsImageUrl] = useState('');

  // Cases Manager State
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [editingCaseId, setEditingCaseId] = useState<string | null>(null);
  const [caseTitle, setCaseTitle] = useState('');
  const [caseCategory, setCaseCategory] = useState('politics');
  const [caseDesc, setCaseDesc] = useState('');
  const [caseTech, setCaseTech] = useState(''); // comma-separated strings
  const [caseConsequences, setCaseConsequences] = useState('');
  const [caseLessons, setCaseLessons] = useState('');
  const [caseImageUrl, setCaseImageUrl] = useState('');

  // User Manager State
  const [usersList, setUsersList] = useState<User[]>([]);

  // Reports State
  const [reportsList, setReportsList] = useState<Report[]>([]);

  const loadAnalytics = async () => {
    if (!token) return;
    try {
      const response = await fetch('/api/admin/analytics', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setMetrics(data.metrics);
        setRecentActivities(data.recentActivities);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadNews = async () => {
    try {
      const response = await fetch('/api/news?limit=100');
      if (response.ok) {
        const data = await response.json();
        setNews(data.news);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadCases = async () => {
    try {
      const response = await fetch('/api/cases');
      if (response.ok) {
        const data = await response.json();
        setCases(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadUsers = async () => {
    if (!token) return;
    try {
      const response = await fetch('/api/admin/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setUsersList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const loadReports = async () => {
    if (!token) return;
    try {
      const response = await fetch('/api/admin/reports', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setReportsList(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (isAdmin && token) {
      setLoading(true);
      Promise.all([
        loadAnalytics(),
        loadNews(),
        loadCases(),
        loadUsers(),
        loadReports()
      ]).finally(() => setLoading(false));
    }
  }, [isAdmin, token, activeTab]);

  // Quick helper to auto-authenticate as admin for preview ease
  const handleQuickAdminLogin = async () => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'admin@deepfakedetect.org', password: 'adminpassword' })
      });
      if (response.ok) {
        const data = await response.json();
        login(data.token, data.user);
        showToast('Successfully authenticated as administrator!', 'success');
      } else {
        showToast('Login credentials mismatch', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Create or Update News
  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle || !newsDesc || !newsContent) {
      showToast('Please fill in required news fields', 'warning');
      return;
    }

    const body = {
      title: newsTitle,
      category: newsCategory,
      description: newsDesc,
      content: newsContent,
      imageUrl: newsImageUrl || undefined
    };

    const endpoint = editingNewsId ? `/api/news/${editingNewsId}` : '/api/news';
    const method = editingNewsId ? 'PUT' : 'POST';

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });

      if (response.ok) {
        showToast(editingNewsId ? 'News item updated' : 'News item published', 'success');
        setEditingNewsId(null);
        setNewsTitle('');
        setNewsDesc('');
        setNewsContent('');
        setNewsImageUrl('');
        loadNews();
        loadAnalytics();
      } else {
        const data = await response.json();
        showToast(data.error || 'Operation failed', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditNews = (item: NewsItem) => {
    setEditingNewsId(item.id);
    setNewsTitle(item.title);
    setNewsCategory(item.category);
    setNewsDesc(item.description);
    setNewsContent(item.content);
    setNewsImageUrl(item.imageUrl);
  };

  const handleDeleteNews = async (id: string) => {
    if (!window.confirm('Delete this news article?')) return;
    try {
      const response = await fetch(`/api/news/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        showToast('News article deleted', 'info');
        loadNews();
        loadAnalytics();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Create or Update Case Study
  const handleSaveCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseTitle || !caseDesc || !caseConsequences || !caseLessons) {
      showToast('Please fill in required case fields', 'warning');
      return;
    }

    const techArray = caseTech ? caseTech.split(',').map(s => s.trim()) : [];

    const body = {
      title: caseTitle,
      category: caseCategory,
      description: caseDesc,
      consequences: caseConsequences,
      lessonsLearned: caseLessons,
      technologyUsed: techArray,
      imageUrl: caseImageUrl || undefined,
      timeline: editingCaseId ? undefined : [
        { time: 'Discovery Date', event: 'Suspected deepfake media identified and analyzed.' }
      ]
    };

    const endpoint = editingCaseId ? `/api/cases/${editingCaseId}` : '/api/cases';
    const method = editingCaseId ? 'PUT' : 'POST';

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
      });

      if (response.ok) {
        showToast(editingCaseId ? 'Case Study updated' : 'Case Study published', 'success');
        setEditingCaseId(null);
        setCaseTitle('');
        setCaseDesc('');
        setCaseTech('');
        setCaseConsequences('');
        setCaseLessons('');
        setCaseImageUrl('');
        loadCases();
        loadAnalytics();
      } else {
        const data = await response.json();
        showToast(data.error || 'Operation failed', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditCase = (item: CaseStudy) => {
    setEditingCaseId(item.id);
    setCaseTitle(item.title);
    setCaseCategory(item.category);
    setCaseDesc(item.description);
    setCaseTech(item.technologyUsed.join(', '));
    setCaseConsequences(item.consequences);
    setCaseLessons(item.lessonsLearned);
    setCaseImageUrl(item.imageUrl);
  };

  const handleDeleteCase = async (id: string) => {
    if (!window.confirm('Delete this case study?')) return;
    try {
      const response = await fetch(`/api/cases/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        showToast('Case study deleted', 'info');
        loadCases();
        loadAnalytics();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete User
  const handleDeleteUser = async (id: string) => {
    if (!window.confirm('Delete user? This deletes all their forum posts and comments.')) return;
    try {
      const response = await fetch(`/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        showToast('User successfully removed', 'info');
        loadUsers();
        loadAnalytics();
      } else {
        const err = await response.json();
        showToast(err.error || 'Deletion failed', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Abuse reports dismissing
  const handleDismissReport = async (id: string) => {
    try {
      const response = await fetch(`/api/admin/reports/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        showToast('Report dismissed successfully', 'success');
        loadReports();
        loadAnalytics();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleModerationDelete = async (report: Report) => {
    if (!window.confirm(`Delete reported ${report.targetType}?`)) return;

    try {
      const endpoint = report.targetType === 'post' 
        ? `/api/forum/posts/${report.targetId}` 
        : `/api/forum/comments/${report.targetId}`;

      const response = await fetch(endpoint, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        showToast(`Reported ${report.targetType} successfully removed`, 'success');
        // Dismiss report automatically
        handleDismissReport(report.id);
      } else {
        showToast('Deletion failed', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // If not admin, block with security panel
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center flex flex-col items-center gap-6 animate-in zoom-in-95 duration-200">
        <div className="p-4 rounded-full bg-rose-950/40 border border-rose-900/40 text-rose-500 glow-accent shadow-xl animate-pulse">
          <ShieldAlert className="w-14 h-14" />
        </div>
        <div>
          <h2 className="text-xl font-display font-extrabold text-slate-100 tracking-tight">Restricted Terminal</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Administrative credentials are required to modify archives, moderate discussion feeds, and view global activity metrics.
          </p>
        </div>

        {/* Easy Quick Login Action for Developers/Reviewers */}
        <div className="p-5 w-full rounded-xl border border-violet-800/10 bg-slate-950/50 flex flex-col gap-3">
          <p className="text-[10px] text-slate-500 font-mono">[PREVIEW ENVIRONMENT ASSISTANCE]</p>
          <button
            onClick={handleQuickAdminLogin}
            className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs rounded-xl shadow-lg border border-violet-500/20 transition-all cursor-pointer"
          >
            Quick Auth as Admin
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col lg:flex-row gap-8">
      
      {/* Sidebar Tabs */}
      <aside className="w-full lg:w-64 flex flex-col gap-2 shrink-0">
        <div className="flex items-center gap-2 p-3 border-b border-slate-900 mb-2">
          <Settings className="w-5 h-5 text-violet-400 glow-accent" />
          <span className="font-display font-extrabold text-slate-200 text-sm tracking-tight">ADMIN COMMANDS</span>
        </div>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'analytics' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
          }`}
        >
          <Layout className="w-4 h-4" />
          Analytics & Activities
        </button>

        <button
          onClick={() => setActiveTab('news')}
          className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'news' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
          }`}
        >
          <Newspaper className="w-4 h-4" />
          Manage News Articles
        </button>

        <button
          onClick={() => setActiveTab('cases')}
          className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'cases' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
          }`}
        >
          <Cpu className="w-4 h-4" />
          Manage Case Studies
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'users' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
          }`}
        >
          <Users className="w-4 h-4" />
          Manage User Directory
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer relative ${
            activeTab === 'reports' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          Abuse Moderation ({reportsList.length})
          {reportsList.length > 0 && (
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
          )}
        </button>
      </aside>

      {/* Main workspace */}
      <main className="flex-1 min-w-0">
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader className="w-8 h-8 text-violet-500 animate-spin" />
          </div>
        ) : (
          <div className="animate-in fade-in duration-200">
            
            {/* 1. Analytics & Activities Tab */}
            {activeTab === 'analytics' && metrics && (
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1 border-b border-slate-900 pb-4">
                  <h2 className="text-xl font-display font-bold text-slate-100">Live System Analytics</h2>
                  <p className="text-xs text-slate-400">Continuous telemetry counters mapping registered data streams.</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="glass-panel p-5 bg-slate-950/20">
                    <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase">News Items</span>
                    <p className="text-2xl font-display font-extrabold text-slate-100 mt-1">{metrics.totalNews}</p>
                  </div>
                  <div className="glass-panel p-5 bg-slate-950/20">
                    <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Case Records</span>
                    <p className="text-2xl font-display font-extrabold text-slate-100 mt-1">{metrics.totalCases}</p>
                  </div>
                  <div className="glass-panel p-5 bg-slate-950/20">
                    <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Registered Analysts</span>
                    <p className="text-2xl font-display font-extrabold text-slate-100 mt-1">{metrics.totalUsers}</p>
                  </div>
                  <div className="glass-panel p-5 bg-slate-950/20">
                    <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Investigation Views</span>
                    <p className="text-2xl font-display font-extrabold text-slate-100 mt-1">{metrics.totalViews}</p>
                  </div>
                </div>

                {/* Recent Activities Feed Ticker */}
                <div className="glass-panel p-6 bg-slate-900/30">
                  <h3 className="text-sm font-semibold text-slate-300 font-display mb-4 uppercase tracking-wider">Telemetry Activities Stream</h3>
                  <div className="flex flex-col gap-3.5 max-h-[380px] overflow-y-auto pr-2">
                    {recentActivities.map((act, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs py-2 border-b border-slate-900/40">
                        <span className="text-slate-300 font-medium font-sans">{act.text}</span>
                        <span className="text-[9px] font-mono text-slate-500">{new Date(act.date).toLocaleDateString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. News Manager Tab */}
            {activeTab === 'news' && (
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1 border-b border-slate-900 pb-4">
                  <h2 className="text-xl font-display font-bold text-slate-100">News Articles Manager</h2>
                  <p className="text-xs text-slate-400">Publish or revise news bulletins and threat disclosures.</p>
                </div>

                {/* Add / Edit Form */}
                <form onSubmit={handleSaveNews} className="glass-panel p-6 bg-slate-900/30 flex flex-col gap-4">
                  <h3 className="text-xs font-bold text-violet-400 uppercase tracking-wider">
                    {editingNewsId ? 'Edit Article' : 'Publish New Article'}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono text-slate-500 uppercase">Title</label>
                      <input
                        type="text"
                        value={newsTitle}
                        onChange={(e) => setNewsTitle(e.target.value)}
                        className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono text-slate-500 uppercase">Category</label>
                      <select
                        value={newsCategory}
                        onChange={(e) => setNewsCategory(e.target.value)}
                        className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                      >
                        <option value="politics">Politics</option>
                        <option value="finance">Finance</option>
                        <option value="celebrities">Celebrities</option>
                        <option value="business">Corporate</option>
                        <option value="social_media">Social Media</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Image URL (Unsplash/Web)</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/..."
                      value={newsImageUrl}
                      onChange={(e) => setNewsImageUrl(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Short Description (Summary)</label>
                    <input
                      type="text"
                      value={newsDesc}
                      onChange={(e) => setNewsDesc(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Detailed Content Body</label>
                    <textarea
                      rows={6}
                      value={newsContent}
                      onChange={(e) => setNewsContent(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none font-sans"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-2.5 mt-2">
                    {editingNewsId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNewsId(null);
                          setNewsTitle('');
                          setNewsDesc('');
                          setNewsContent('');
                          setNewsImageUrl('');
                        }}
                        className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-400 cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    )}
                    <button
                      type="submit"
                      className="px-5 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      {editingNewsId ? 'Apply Update' : 'Publish Article'}
                    </button>
                  </div>
                </form>

                {/* News Table List */}
                <div className="glass-panel p-4 bg-slate-900/30 overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-400">
                    <thead>
                      <tr className="border-b border-slate-900 text-slate-500">
                        <th className="pb-3 font-semibold">Title</th>
                        <th className="pb-3 font-semibold">Category</th>
                        <th className="pb-3 font-semibold">Date</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {news.map((item) => (
                        <tr key={item.id} className="border-b border-slate-900/50 hover:bg-slate-950/25">
                          <td className="py-3 font-medium text-slate-200 pr-4 line-clamp-1 max-w-[200px] sm:max-w-[300px]">{item.title}</td>
                          <td className="py-3 uppercase font-mono text-[10px] text-violet-400">{item.category}</td>
                          <td className="py-3 text-[10px] font-mono">{new Date(item.publishedAt).toLocaleDateString()}</td>
                          <td className="py-3 text-right flex justify-end gap-2.5">
                            <button
                              onClick={() => handleEditNews(item)}
                              className="p-1 text-slate-400 hover:text-white hover:bg-white/5 rounded cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteNews(item.id)}
                              className="p-1 text-slate-400 hover:text-red-400 hover:bg-white/5 rounded cursor-pointer"
                            >
                              <Trash className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. Case Studies Tab */}
            {activeTab === 'cases' && (
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1 border-b border-slate-900 pb-4">
                  <h2 className="text-xl font-display font-bold text-slate-100">Case Studies Manager</h2>
                  <p className="text-xs text-slate-400">Publish, modify, or deprecate threat-vector case histories.</p>
                </div>

                {/* Add / Edit Case Form */}
                <form onSubmit={handleSaveCase} className="glass-panel p-6 bg-slate-900/30 flex flex-col gap-4">
                  <h3 className="text-xs font-bold text-violet-400 uppercase tracking-wider">
                    {editingCaseId ? 'Edit Case study' : 'Publish New Case Study'}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono text-slate-500 uppercase">Title</label>
                      <input
                        type="text"
                        value={caseTitle}
                        onChange={(e) => setCaseTitle(e.target.value)}
                        className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono text-slate-500 uppercase">Category</label>
                      <select
                        value={caseCategory}
                        onChange={(e) => setCaseCategory(e.target.value)}
                        className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                      >
                        <option value="politics">Politics</option>
                        <option value="finance">Financial Scams</option>
                        <option value="celebrities">Celebrities</option>
                        <option value="social_media">Social Media</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Image URL (Unsplash)</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/..."
                      value={caseImageUrl}
                      onChange={(e) => setCaseImageUrl(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Short Description (Overview)</label>
                    <input
                      type="text"
                      value={caseDesc}
                      onChange={(e) => setCaseDesc(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Technology/Attack Vectors (Comma Separated)</label>
                    <input
                      type="text"
                      placeholder="AI Voice Clones, GAN Autofilters, ElevenLabs, DeepFaceLive"
                      value={caseTech}
                      onChange={(e) => setCaseTech(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Security Consequences</label>
                    <textarea
                      rows={3}
                      value={caseConsequences}
                      onChange={(e) => setCaseConsequences(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none font-sans"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-mono text-slate-500 uppercase">Defense Lessons Learned</label>
                    <textarea
                      rows={3}
                      value={caseLessons}
                      onChange={(e) => setCaseLessons(e.target.value)}
                      className="px-3.5 py-2 bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded-lg focus:outline-none font-sans"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-2.5 mt-2">
                    {editingCaseId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCaseId(null);
                          setCaseTitle('');
                          setCaseDesc('');
                          setCaseTech('');
                          setCaseConsequences('');
                          setCaseLessons('');
                          setCaseImageUrl('');
                        }}
                        className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-400 cursor-pointer"
                      >
                        Cancel Edit
                      </button>
                    )}
                    <button
                      type="submit"
                      className="px-5 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      {editingCaseId ? 'Apply Update' : 'Publish Case study'}
                    </button>
                  </div>
                </form>

                {/* Cases Table List */}
                <div className="glass-panel p-4 bg-slate-900/30 overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-400">
                    <thead>
                      <tr className="border-b border-slate-900 text-slate-500">
                        <th className="pb-3 font-semibold">Case Title</th>
                        <th className="pb-3 font-semibold">Category</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cases.map((item) => (
                        <tr key={item.id} className="border-b border-slate-900/50 hover:bg-slate-950/25">
                          <td className="py-3 font-medium text-slate-200 pr-4">{item.title}</td>
                          <td className="py-3 uppercase font-mono text-[10px] text-violet-400">{item.category}</td>
                          <td className="py-3 text-right flex justify-end gap-2.5">
                            <button
                              onClick={() => handleEditCase(item)}
                              className="p-1 text-slate-400 hover:text-white hover:bg-white/5 rounded cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteCase(item.id)}
                              className="p-1 text-slate-400 hover:text-red-400 hover:bg-white/5 rounded cursor-pointer"
                            >
                              <Trash className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 4. Users Manager Tab */}
            {activeTab === 'users' && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1 border-b border-slate-900 pb-4">
                  <h2 className="text-xl font-display font-bold text-slate-100">User Directory</h2>
                  <p className="text-xs text-slate-400">Roster of registered portal analysts with administrative authority levels.</p>
                </div>

                <div className="glass-panel p-4 bg-slate-900/30 overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-400">
                    <thead>
                      <tr className="border-b border-slate-900 text-slate-500">
                        <th className="pb-3 font-semibold">Username</th>
                        <th className="pb-3 font-semibold">Email</th>
                        <th className="pb-3 font-semibold">Role</th>
                        <th className="pb-3 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {usersList.map((usr) => (
                        <tr key={usr.id} className="border-b border-slate-900/50 hover:bg-slate-950/25">
                          <td className="py-3 font-medium text-slate-200">@{usr.username}</td>
                          <td className="py-3 text-slate-400 font-mono text-[11px]">{usr.email}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider font-mono ${
                              usr.role === 'admin' ? 'bg-fuchsia-950/40 text-fuchsia-300 border border-fuchsia-800/20' : 'bg-slate-950 text-slate-400'
                            }`}>
                              {usr.role}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            {usr.role !== 'admin' ? (
                              <button
                                onClick={() => handleDeleteUser(usr.id)}
                                className="p-1 text-slate-400 hover:text-red-400 hover:bg-white/5 rounded transition-colors cursor-pointer"
                                title="Delete User"
                              >
                                <Trash className="w-3.5 h-3.5" />
                              </button>
                            ) : (
                              <span className="text-[10px] text-slate-600 italic">Protected</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 5. Abuse Reports / Moderation Tab */}
            {activeTab === 'reports' && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1 border-b border-slate-900 pb-4">
                  <h2 className="text-xl font-display font-bold text-slate-100">Abuse Moderation Desk</h2>
                  <p className="text-xs text-slate-400">Roster of community abuse tickets waiting for technical moderation and purge actions.</p>
                </div>

                {reportsList.length === 0 ? (
                  <div className="glass-panel p-16 text-center flex flex-col items-center gap-4">
                    <CheckSquare className="w-12 h-12 text-violet-500" />
                    <div>
                      <h3 className="text-slate-200 font-display font-bold">Clear desk</h3>
                      <p className="text-slate-500 text-xs mt-1">No reported abuse content found. Integrity index nominal.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {reportsList.map((rep) => (
                      <div key={rep.id} className="glass-panel p-5 bg-slate-950/40 border-rose-950/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex flex-col gap-2 max-w-2xl">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-rose-950/40 text-[9px] font-mono text-rose-400 font-bold border border-rose-900/20 uppercase">
                              Reported {rep.targetType}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">ID: {rep.targetId}</span>
                          </div>
                          
                          <p className="text-xs text-slate-300 font-sans leading-relaxed">
                            <span className="text-slate-500 font-medium">Reason:</span> "{rep.reason}"
                          </p>

                          <div className="text-[10px] text-slate-500">
                            Filed by <span className="text-slate-400">@{rep.reportedByName}</span> on {new Date(rep.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        <div className="flex gap-2 self-end sm:self-center">
                          <button
                            onClick={() => handleDismissReport(rep.id)}
                            className="px-3 py-1.5 rounded-lg border border-slate-800 text-[10px] font-bold text-slate-400 hover:text-white hover:bg-slate-900 cursor-pointer"
                          >
                            Dismiss
                          </button>
                          <button
                            onClick={() => handleModerationDelete(rep)}
                            className="px-3 py-1.5 rounded-lg bg-red-950/30 border border-red-900/30 text-[10px] font-bold text-red-400 hover:text-red-300 hover:bg-red-950/50 cursor-pointer"
                          >
                            Delete Item
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        )}
      </main>

    </div>
  );
}
