import React, { useEffect, useState } from 'react';
import { MessageSquare, Heart, AlertOctagon, Plus, Search, Calendar, User as UserIcon, ArrowLeft, Send, Trash, ShieldAlert, AlertCircle, Loader } from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import { useToast } from '../components/Toast';
import { ForumPost, ForumComment } from '../types';

interface ForumProps {
  onOpenAuthModal: (mode: 'login' | 'register') => void;
}

export default function Forum({ onOpenAuthModal }: ForumProps) {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  
  // Create Post Drawer/State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('General');

  // Single active post view
  const [activePost, setActivePost] = useState<ForumPost | null>(null);
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [newCommentContent, setNewCommentContent] = useState('');

  const { user, token, isAdmin } = useAuth();
  const { showToast } = useToast();

  const categories = ['General', 'Politics', 'Celebrities', 'Financial Scams', 'Social Media'];

  const loadPosts = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (search) queryParams.append('search', search);
      if (category) queryParams.append('category', category);

      const response = await fetch(`/api/forum/posts?${queryParams.toString()}`);
      if (response.ok) {
        const data = await response.json();
        setPosts(data);
      }
    } catch (err) {
      console.error('Failed to load forum posts', err);
    } finally {
      setLoading(false);
    }
  };

  const loadComments = async (postId: string) => {
    setCommentsLoading(true);
    try {
      const response = await fetch(`/api/forum/posts/${postId}/comments`);
      if (response.ok) {
        const data = await response.json();
        setComments(data);
      }
    } catch (err) {
      console.error('Failed to load comments', err);
    } finally {
      setCommentsLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [search, category]);

  useEffect(() => {
    if (activePost) {
      loadComments(activePost.id);
    }
  }, [activePost]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    if (!newPostTitle || !newPostContent || !newPostCategory) {
      showToast('Please fill in all fields', 'warning');
      return;
    }

    try {
      const response = await fetch('/api/forum/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: newPostTitle,
          content: newPostContent,
          category: newPostCategory
        })
      });

      if (response.ok) {
        const post = await response.json();
        showToast('Discussion thread successfully published!', 'success');
        setPosts(prev => [post, ...prev]);
        setShowCreateModal(false);
        setNewPostTitle('');
        setNewPostContent('');
      } else {
        const err = await response.json();
        showToast(err.error || 'Failed to publish post', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Server error', 'error');
    }
  };

  const handleLikePost = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!user) {
      showToast('Please sign in to like discussions', 'info');
      onOpenAuthModal('login');
      return;
    }

    try {
      const response = await fetch(`/api/forum/posts/${id}/like`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        // Update list
        setPosts(prev => prev.map(p => p.id === id ? { ...p, likes: data.likes } : p));
        // Update active post
        if (activePost && activePost.id === id) {
          setActivePost(prev => prev ? { ...prev, likes: data.likes } : null);
        }
      }
    } catch (err) {
      console.error('Failed to like post', err);
    }
  };

  const handleReportPost = async (id: string) => {
    if (!user) {
      showToast('Please sign in to file abuse reports', 'info');
      onOpenAuthModal('login');
      return;
    }

    const reason = prompt('Please specify the reason for reporting this post (e.g. offensive, misinformation):');
    if (!reason) return;

    try {
      const response = await fetch(`/api/forum/posts/${id}/report`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ reason })
      });

      if (response.ok) {
        showToast('Report successfully submitted. Admins will review this thread.', 'success');
      } else {
        const err = await response.json();
        showToast(err.error || 'Failed to submit report', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this discussion? This action cannot be undone.')) return;

    try {
      const response = await fetch(`/api/forum/posts/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        showToast('Discussion thread deleted', 'info');
        setPosts(prev => prev.filter(p => p.id !== id));
        setActivePost(null);
      } else {
        const err = await response.json();
        showToast(err.error || 'Failed to delete post', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showToast('Please sign in to write comments', 'info');
      onOpenAuthModal('login');
      return;
    }

    if (!newCommentContent.trim()) return;

    try {
      const response = await fetch(`/api/forum/posts/${activePost!.id}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: newCommentContent })
      });

      if (response.ok) {
        const comment = await response.json();
        setComments(prev => [...prev, comment]);
        setNewCommentContent('');
        // Update comment counts
        setPosts(prev => prev.map(p => p.id === activePost!.id ? { ...p, commentsCount: p.commentsCount + 1 } : p));
        setActivePost(prev => prev ? { ...prev, commentsCount: prev.commentsCount + 1 } : null);
        showToast('Comment posted', 'success');
      } else {
        const err = await response.json();
        showToast(err.error || 'Failed to post comment', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!window.confirm('Delete this comment?')) return;

    try {
      const response = await fetch(`/api/forum/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setComments(prev => prev.filter(c => c.id !== commentId));
        setPosts(prev => prev.map(p => p.id === activePost!.id ? { ...p, commentsCount: Math.max(0, p.commentsCount - 1) } : p));
        setActivePost(prev => prev ? { ...prev, commentsCount: Math.max(0, prev.commentsCount - 1) } : null);
        showToast('Comment deleted', 'info');
      } else {
        const err = await response.json();
        showToast(err.error || 'Failed to delete comment', 'error');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 1. Thread Details Deep Dive View
  if (activePost) {
    const isOwner = user && user.id === activePost.authorId;
    const canDelete = isOwner || isAdmin;
    const userLiked = user && activePost.likes.includes(user.id);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-5">
        
        {/* Back control */}
        <button
          onClick={() => {
            setActivePost(null);
            loadPosts();
          }}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer mr-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Discussions
        </button>

        {/* Post Payload */}
        <div className="glass-panel p-6 sm:p-8 bg-slate-900/40 border-violet-800/10 flex flex-col gap-5 relative">
          
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded bg-violet-950/50 border border-violet-800/20 text-[9px] font-mono text-violet-400 uppercase font-semibold">
              {activePost.category}
            </span>
            {canDelete && (
              <button
                onClick={() => handleDeletePost(activePost.id)}
                className="p-1.5 rounded-lg bg-red-950/20 border border-red-900/30 text-red-400 hover:text-red-300 hover:bg-red-950/40 transition-colors cursor-pointer"
                title="Delete Thread"
              >
                <Trash className="w-4 h-4" />
              </button>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-100 tracking-tight leading-tight">
            {activePost.title}
          </h1>

          <div className="flex items-center gap-2.5 text-xs text-slate-500 pb-4 border-b border-slate-900">
            <div className="w-6 h-6 rounded-full bg-violet-950 border border-violet-800/30 flex items-center justify-center text-[10px] font-bold text-violet-300 uppercase">
              {activePost.authorName[0]}
            </div>
            <span>
              Posted by <span className="text-slate-300 font-medium">@{activePost.authorName}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-violet-500" />
              {new Date(activePost.createdAt).toLocaleDateString()}
            </span>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans">
            {activePost.content}
          </p>

          <div className="flex items-center gap-4 pt-3 border-t border-slate-900 mt-2">
            <button
              onClick={() => handleLikePost(activePost.id)}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                userLiked 
                  ? 'bg-rose-950/40 border-rose-800/30 text-rose-300' 
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${userLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{activePost.likes.length} Likes</span>
            </button>

            <button
              onClick={() => handleReportPost(activePost.id)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white cursor-pointer ml-auto"
            >
              <AlertOctagon className="w-3.5 h-3.5" />
              <span>Report Abuse</span>
            </button>
          </div>

        </div>

        {/* Comments Core */}
        <div className="flex flex-col gap-4">
          <h3 className="text-base font-display font-bold text-slate-200 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-violet-400" />
            Comments ({activePost.commentsCount})
          </h3>

          {commentsLoading ? (
            <div className="h-20 flex items-center justify-center">
              <Loader className="w-6 h-6 text-violet-500 animate-spin" />
            </div>
          ) : comments.length === 0 ? (
            <div className="p-8 text-center rounded-xl border border-slate-900 bg-slate-950/20 text-slate-500 text-xs">
              No replies yet. Start the conversation below.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {comments.map((comment) => {
                const commentDeletable = isAdmin || (user && user.id === comment.authorId);
                return (
                  <div key={comment.id} className="p-4 rounded-xl border border-slate-900 bg-slate-950/40 flex flex-col gap-3 relative animate-in fade-in duration-200">
                    
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-slate-900 border border-violet-800/20 flex items-center justify-center text-[9px] font-bold text-slate-400 uppercase">
                          {comment.authorName[0]}
                        </div>
                        <span className="text-slate-300 font-medium">@{comment.authorName}</span>
                        <span>•</span>
                        <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                      </div>
                      {commentDeletable && (
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          className="p-1 text-slate-500 hover:text-red-400 rounded hover:bg-white/5 transition-colors cursor-pointer"
                          title="Delete comment"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans pl-1">
                      {comment.content}
                    </p>

                  </div>
                );
              })}
            </div>
          )}

          {/* Add Comment Section */}
          {user ? (
            <form onSubmit={handleAddComment} className="flex gap-2.5 mt-4">
              <input
                type="text"
                placeholder="Share your forensic thoughts on this thread..."
                value={newCommentContent}
                onChange={(e) => setNewCommentContent(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-violet-800/10 focus:border-violet-500/50 text-xs sm:text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-violet-500"
                required
              />
              <button
                type="submit"
                className="px-5 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs sm:text-sm rounded-xl border border-violet-500/20 shadow-lg flex items-center gap-1.5 cursor-pointer hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                Reply
              </button>
            </form>
          ) : (
            <div className="p-6 text-center border border-dashed border-violet-900/20 rounded-xl bg-violet-950/5 mt-4 flex flex-col items-center gap-3">
              <ShieldAlert className="w-8 h-8 text-violet-500" />
              <div>
                <p className="text-xs text-slate-300 font-semibold">Authentication Required</p>
                <p className="text-[10px] text-slate-500 mt-1">Please log in to participate in the forensic discussions.</p>
              </div>
              <button
                onClick={() => onOpenAuthModal('login')}
                className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </div>
          )}

        </div>

      </div>
    );
  }

  // 2. Main Forum Threads List View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-10">
      
      {/* Title */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-slate-900 pb-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-display font-bold text-slate-100 tracking-tight">Analyst Discussion Forum</h1>
          <p className="text-xs text-slate-400">Join verified cybersecurity professionals discussing synthetic media anomalies and threats.</p>
        </div>

        {/* Action button */}
        {user ? (
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg border border-violet-500/20 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            New Thread
          </button>
        ) : (
          <button
            onClick={() => {
              showToast('Please sign in to write posts', 'info');
              onOpenAuthModal('login');
            }}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-900 border border-violet-800/10 text-slate-300 hover:text-white hover:bg-slate-800 text-xs font-semibold rounded-xl transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Sign In to Post
          </button>
        )}
      </div>

      {/* Categories & Search Grid */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        {/* Categories pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
          <button
            onClick={() => setCategory('')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
              category === ''
                ? 'bg-violet-950/50 border-violet-500 text-violet-300 font-semibold'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Threads
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-violet-950/50 border-violet-500 text-violet-300 font-semibold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search discussions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-violet-800/10 focus:border-violet-500/50 text-xs text-slate-200 focus:outline-none"
          />
        </div>
      </div>

      {/* Threads list */}
      {loading ? (
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="glass-panel p-6 h-32 flex items-center justify-center cyber-pulse-animation">
              <span className="text-xs text-slate-500 font-mono">LOADING_DISCUSSION_STREAMS...</span>
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="glass-panel p-16 text-center">
          <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <h3 className="text-slate-200 font-semibold font-display text-lg">No Discussions Found</h3>
          <p className="text-slate-400 text-xs mt-1">Be the first to launch a forensic topic thread!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => {
            const hasUserLiked = user && post.likes.includes(user.id);
            return (
              <div
                key={post.id}
                onClick={() => setActivePost(post)}
                className="glass-panel p-5 bg-slate-900/30 hover:scale-[1.005] transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer group"
              >
                
                {/* Text specs */}
                <div className="flex flex-col gap-2.5 max-w-3xl">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-violet-800/15 text-[9px] font-mono text-violet-400 uppercase font-semibold">
                      {post.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-violet-500" />
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-base font-display font-bold text-slate-200 tracking-tight leading-snug group-hover:text-violet-400 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {post.content}
                  </p>

                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-1">
                    <UserIcon className="w-3 h-3 text-violet-400" />
                    <span>@{post.authorName}</span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex items-center gap-3 sm:flex-col sm:items-end self-end sm:self-center">
                  
                  <div className="flex items-center gap-1 text-xs text-slate-400 px-2.5 py-1 rounded bg-slate-950/50 border border-slate-900">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                    <span>{post.commentsCount}</span>
                  </div>

                  <button
                    onClick={(e) => handleLikePost(post.id, e)}
                    className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded border transition-colors cursor-pointer ${
                      hasUserLiked 
                        ? 'bg-rose-950/20 border-rose-900/30 text-rose-400' 
                        : 'bg-slate-950/50 border-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${hasUserLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{post.likes.length}</span>
                  </button>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Create Post Modal Overlay */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm cursor-pointer"
            onClick={() => setShowCreateModal(false)}
          />

          {/* Modal content */}
          <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-violet-800/30 bg-slate-900 p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <h2 className="text-lg font-display font-bold text-violet-400 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-violet-500" />
              CREATE DISCUSSION THREAD
            </h2>

            <form onSubmit={handleCreatePost} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Title</label>
                <input
                  type="text"
                  placeholder="Summarize the core forensics point..."
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-violet-800/10 focus:border-violet-500/50 text-xs sm:text-sm text-slate-200 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Category</label>
                <select
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-violet-800/10 focus:border-violet-500/50 text-xs sm:text-sm text-slate-300 focus:outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-slate-950 text-slate-300">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Content Body</label>
                <textarea
                  placeholder="Share details, attack vectors, logs, or analysis..."
                  rows={5}
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-violet-800/10 focus:border-violet-500/50 text-xs sm:text-sm text-slate-200 focus:outline-none font-sans"
                  required
                />
              </div>

              <div className="flex gap-2.5 mt-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-950 text-slate-400 border border-slate-800 rounded-xl hover:text-white transition-colors text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs flex items-center gap-1 cursor-pointer transition-all hover:scale-[1.01]"
                >
                  Publish Thread
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
