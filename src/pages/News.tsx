import React, { useEffect, useState } from 'react';
import { Search, Filter, Calendar, Eye, Heart, ArrowLeft, Loader, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { NewsItem } from '../types';
import { useToast } from '../components/Toast';

interface NewsProps {
  selectedId: string | null;
  onClearSelectedId: () => void;
  onSelectNews?: (id: string) => void;
}

export default function News({ selectedId, onClearSelectedId, onSelectNews }: NewsProps) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Selected single article state
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);
  const [articleLoading, setArticleLoading] = useState(false);
  const [likedArticles, setLikedArticles] = useState<string[]>([]);

  const { showToast } = useToast();

  const categories = [
    { id: '', label: 'All Categories' },
    { id: 'politics', label: 'Politics' },
    { id: 'finance', label: 'Financial Scams' },
    { id: 'celebrities', label: 'Celebrities' },
    { id: 'business', label: 'Corporate' },
    { id: 'social_media', label: 'Social Media' },
  ];

  // Load list of news
  async function fetchNews() {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: String(page),
        limit: '6',
        search,
        category,
      });

      const response = await fetch(`/api/news?${queryParams.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setNews(data.news);
        setTotalPages(data.totalPages);
      }
    } catch (err) {
      console.error('Error fetching news', err);
    } finally {
      setLoading(false);
    }
  }

  // Load single article details if selectedId is set
  async function loadSingleArticle(id: string) {
    setArticleLoading(true);
    try {
      const response = await fetch(`/api/news/${id}`);
      if (response.ok) {
        const data = await response.json();
        setActiveArticle(data);
      } else {
        showToast('Article not found', 'error');
        onClearSelectedId();
      }
    } catch (err) {
      console.error('Error fetching article', err);
    } finally {
      setArticleLoading(false);
    }
  }

  useEffect(() => {
    if (selectedId) {
      loadSingleArticle(selectedId);
    } else {
      setActiveArticle(null);
    }
  }, [selectedId]);

  useEffect(() => {
    fetchNews();
  }, [page, category, search]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1); // Reset page to 1
  };

  const handleCategorySelect = (catId: string) => {
    setCategory(catId);
    setPage(1);
  };

  const handleLikeArticle = (id: string) => {
    if (likedArticles.includes(id)) {
      setLikedArticles(prev => prev.filter(aId => aId !== id));
      if (activeArticle && activeArticle.id === id) {
        setActiveArticle(prev => prev ? { ...prev, likes: prev.likes - 1 } : null);
      }
      showToast('Article unliked', 'info');
    } else {
      setLikedArticles(prev => [...prev, id]);
      if (activeArticle && activeArticle.id === id) {
        setActiveArticle(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
      }
      showToast('Article liked', 'success');
    }
  };

  if (activeArticle) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-5">
        
        {/* Back navigation */}
        <button
          onClick={onClearSelectedId}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer mr-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Archives
        </button>

        {articleLoading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader className="w-8 h-8 text-violet-500 animate-spin" />
          </div>
        ) : (
          <article className="flex flex-col gap-8">
            {/* Header info */}
            <div className="flex flex-col gap-3">
              <span className="px-3 py-1 bg-violet-950/50 border border-violet-500/20 text-xs font-mono text-violet-300 uppercase font-semibold tracking-wider rounded-md w-fit">
                {activeArticle.category}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-slate-100 tracking-tight leading-tight">
                {activeArticle.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2 pb-4 border-b border-slate-900">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-violet-500" />
                  {new Date(activeArticle.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-violet-500" />
                  {activeArticle.views} Investigative Views
                </span>
                <span className="flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-violet-500" />
                  {activeArticle.likes} Verification Likes
                </span>
                <span className="ml-auto text-slate-500">
                  By Analyst <span className="text-violet-400 font-mono font-medium">@{activeArticle.author}</span>
                </span>
              </div>
            </div>

            {/* Featured Image */}
            <div className="rounded-2xl border border-white/5 overflow-hidden h-72 sm:h-96 w-full shadow-2xl">
              <img 
                src={activeArticle.imageUrl} 
                alt={activeArticle.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Content Body */}
            <div className="flex flex-col gap-6 text-slate-300 text-sm sm:text-base leading-relaxed tracking-wide font-sans max-w-none">
              <p className="font-semibold text-violet-300 text-base sm:text-lg border-l-2 border-violet-500 pl-4 py-1 bg-violet-950/10">
                {activeArticle.description}
              </p>
              
              <div className="whitespace-pre-line flex flex-col gap-4">
                {activeArticle.content}
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex items-center gap-4 py-6 border-t border-slate-900 mt-6">
              <button
                onClick={() => handleLikeArticle(activeArticle!.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  likedArticles.includes(activeArticle.id)
                    ? 'bg-rose-950/50 text-rose-300 border-rose-500/30'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${likedArticles.includes(activeArticle.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                {likedArticles.includes(activeArticle.id) ? 'Article Verified' : 'Verify Article'}
              </button>
            </div>
          </article>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-10">
      
      {/* Search and Filters Header */}
      <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center border-b border-slate-900 pb-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-display font-bold text-slate-100 tracking-tight">Intelligence Archives</h1>
          <p className="text-xs text-slate-400">Search and filter deepfake threats, forensic discoveries, and news bulletins.</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search news records..."
            value={search}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-violet-800/10 focus:border-violet-500/50 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* Categories Horizontal Scroller */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategorySelect(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-medium border whitespace-nowrap transition-all cursor-pointer ${
              category === cat.id
                ? 'bg-violet-600 border-violet-500 text-white shadow-lg'
                : 'bg-slate-900 border-violet-900/10 text-slate-300 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Archives Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass-panel p-5 h-72 flex items-center justify-center cyber-pulse-animation">
              <span className="text-xs text-slate-500 font-mono">RETRIEVING_DATA_STREAM...</span>
            </div>
          ))}
        </div>
      ) : news.length === 0 ? (
        <div className="glass-panel p-16 text-center flex flex-col items-center justify-center gap-4">
          <Filter className="w-12 h-12 text-slate-600" />
          <div>
            <h3 className="text-slate-200 font-semibold font-display text-lg">No Intel Found</h3>
            <p className="text-slate-400 text-xs mt-1">Adjust search metrics or categories and try again.</p>
          </div>
          <button
            onClick={() => {
              setSearch('');
              setCategory('');
            }}
            className="px-4 py-2 bg-slate-900 border border-violet-800/20 text-xs font-semibold text-violet-400 rounded-xl hover:text-violet-300 transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <div key={item.id} className="glass-panel flex flex-col overflow-hidden bg-slate-900/40 hover:scale-[1.01] transition-all group">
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
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
                  <Calendar className="w-3 h-3 text-violet-500" />
                  {new Date(item.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
                <h3 className="font-display font-bold text-slate-200 text-sm sm:text-base tracking-tight leading-snug line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                {/* Footer specs */}
                <div className="mt-auto pt-3 border-t border-slate-900 flex items-center justify-between text-slate-500 text-[10px]">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-slate-600" />
                    {item.likes}
                  </span>
                  <button
                    onClick={() => onSelectNews ? onSelectNews(item.id) : loadSingleArticle(item.id)}
                    className="flex items-center gap-1 text-xs font-semibold text-violet-400 hover:text-violet-300 cursor-pointer"
                  >
                    Read More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-8 pt-4 border-t border-slate-900">
          <button
            onClick={() => setPage(p => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="p-2 rounded-xl bg-slate-900 border border-violet-800/10 disabled:opacity-30 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-slate-400">
            Page <span className="text-violet-400 font-semibold">{page}</span> of {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="p-2 rounded-xl bg-slate-900 border border-violet-800/10 disabled:opacity-30 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
