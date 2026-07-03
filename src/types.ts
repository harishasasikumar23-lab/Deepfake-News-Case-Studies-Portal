export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  content: string;
  category: 'politics' | 'entertainment' | 'business' | 'finance' | 'social_media';
  imageUrl: string;
  publishedAt: string;
  views: number;
  likes: number;
  author: string;
}

export interface TimelineEvent {
  time: string;
  event: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: 'politics' | 'celebrities' | 'finance' | 'social_media';
  imageUrl: string;
  description: string;
  timeline: TimelineEvent[];
  technologyUsed: string[];
  consequences: string;
  lessonsLearned: string;
}

export interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
  category: string;
  likes: string[]; // User IDs who liked the post
  commentsCount: number;
  reportsCount: number;
}

export interface ForumComment {
  id: string;
  postId: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: string;
}

export interface Report {
  id: string;
  targetId: string; // post ID or comment ID
  targetType: 'post' | 'comment';
  reason: string;
  reportedBy: string;
  reportedByName: string;
  createdAt: string;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export interface TrendData {
  year: string;
  cases: number;
  scams: number;
}

export interface IndustryImpactData {
  industry: string;
  percentage: number;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
}
