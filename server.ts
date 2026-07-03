import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { 
  User, NewsItem, CaseStudy, ForumPost, ForumComment, Report 
} from './src/types.js';

const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'deepfake-portal-cybersecurity-secret-2026';
const DB_FILE = path.join(process.cwd(), 'data', 'db.json');

// Ensure database directory and file exist
function initDatabase() {
  const dir = path.dirname(DB_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const defaultAdminPasswordHash = bcrypt.hashSync('adminpassword', 10);
  const defaultUserPasswordHash = bcrypt.hashSync('password123', 10);

  const initialData = {
    users: [
      {
        id: 'user_admin',
        username: 'cyber_admin',
        email: 'admin@deepfakedetect.org',
        passwordHash: defaultAdminPasswordHash,
        role: 'admin',
        createdAt: new Date().toISOString()
      },
      {
        id: 'user_jane',
        username: 'analyst_jane',
        email: 'jane@deepfakedetect.org',
        passwordHash: defaultUserPasswordHash,
        role: 'user',
        createdAt: new Date().toISOString()
      }
    ],
    news: [
      {
        id: 'news_1',
        title: 'New Hampshire Biden Robocall Leads to Historic FCC AI-Voice Ban',
        description: 'An unauthorized AI clone of President Biden\'s voice urged voters to stay home during the primaries, triggering a swift federal response.',
        content: 'In early January 2024, thousands of voters in New Hampshire received a robocall featuring a cloned voice of U.S. President Joe Biden. The message utilized Biden\'s signature phrase "What a bunch of malarkey" and discouraged democratic voters from participating in the state\'s primary election. Investigations quickly traced the call back to a political consultant who claimed to have created it in under 20 minutes for less than $500. This incident marked a watershed moment for regulatory agencies, culminating in the FCC issuing an immediate ban on AI-generated voices in robocalls under the Telephone Consumer Protection Act. Experts warn this is just the tip of the iceberg for election-year disinformation.',
        category: 'politics',
        imageUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=800',
        publishedAt: '2026-06-15T10:00:00Z',
        views: 342,
        likes: 85,
        author: 'cyber_admin'
      },
      {
        id: 'news_2',
        title: 'Deepfake CFO Tricks Employee into Transmitting $25 Million',
        description: 'A finance professional in Hong Kong paid scammers after a video conference call filled with AI-cloned versions of their actual colleagues.',
        content: 'In one of the most sophisticated financial deepfake scams to date, a multinational firm\'s branch in Hong Kong was defrauded of HK$200 million ($25.6 million). The employee became suspicious after receiving a message purporting to be from the UK-based Chief Financial Officer, but any doubts were erased during a group video call. Scammers had used publicly available video footage of the CFO and other colleagues, utilizing advanced real-time video cloning and lip-syncing algorithms to make them speak and interact realistically. The employee was instructed to execute 15 transactions, only realizing the deception days later when verifying with the parent company. Authorities emphasize that corporate training must now include multi-channel out-of-band validation for large financial transfers.',
        category: 'finance',
        imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
        publishedAt: '2026-06-20T14:30:00Z',
        views: 521,
        likes: 124,
        author: 'cyber_admin'
      },
      {
        id: 'news_3',
        title: 'TikTok Viral Impersonators Leverage Fake Livestreams for Crypto Scams',
        description: 'Sophisticated real-time video loops of famous figures are pulling millions of views and tricking viewers into fraudulent investments.',
        content: 'An ongoing investigation into viral social media accounts has exposed a network of TikTok and Twitch channels broadcasting continuous "live" streams of Elon Musk, MrBeast, and other prominent figures. The broadcasts are highly realistic, combining pre-recorded footage with real-time AI voice generation and synchronized mouth movements. The loops encourage viewers to scan QR codes or visit websites promising high-return crypto doubling schemes. Social platforms are struggling to keep pace, as the streams bypass traditional automated filters by injecting subtle noise patterns and altering backgrounds. Cyber safety firms advise social media users to check verification badges and look for visual artifacts around the face and eyes of the speaker.',
        category: 'social_media',
        imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800',
        publishedAt: '2026-06-28T09:15:00Z',
        views: 289,
        likes: 67,
        author: 'analyst_jane'
      },
      {
        id: 'news_4',
        title: 'Deepfake Cyber Insurance Fraud Surges 150% in Corporate Sector',
        description: 'New industry report shows biometric verification systems failing against high-fidelity voice and video clones.',
        content: 'The 2026 Global Biometric Security Threat Report indicates a staggering 150% increase in deepfake-powered corporate fraud. Traditional "know your customer" (KYC) onboarding solutions and voice-verification banking protocols are increasingly vulnerable to generative audio and video. Financial institutions have reported cases where scammers successfully opened bank accounts and secured loans using fake identities synthesised with deep learning models. Security experts urge a move towards cryptographically signed identity credentials and behavioral biometrics, which analyze human interaction speeds and mouse-movement cadences rather than raw physical traits.',
        category: 'business',
        imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
        publishedAt: '2026-07-01T16:45:00Z',
        views: 195,
        likes: 41,
        author: 'analyst_jane'
      }
    ],
    caseStudies: [
      {
        id: 'case_1',
        title: 'The New Hampshire Robocall Interference',
        category: 'politics',
        imageUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=800',
        description: 'An AI-generated voice clone of US President Joe Biden targeted thousands of voters ahead of the 2024 New Hampshire primary, telling them to save their votes for November.',
        timeline: [
          { time: 'Jan 21, 2024', event: 'Robocalls are broadcasted to over 5,000 New Hampshire registered voters.' },
          { time: 'Jan 22, 2024', event: 'The Attorney General launches a voter suppression and fraud investigation.' },
          { time: 'Feb 06, 2024', event: 'FCC rules that AI voice clones are prohibited under the Telephone Consumer Protection Act.' },
          { time: 'May 2024', event: 'Culprits are identified and face federal charges and millions in fines.' }
        ],
        technologyUsed: ['ElevenLabs Voice Synthesis', 'Caller ID Spoofing Software', 'VoIP Broadcasting Platforms'],
        consequences: 'Disrupted local voter confidence, triggered swift administrative actions by the Federal Communications Commission (FCC), and led to a federal ban on AI-generated voices in unsolicited marketing and robocalls.',
        lessonsLearned: 'Audio watermarking must be integrated into voice-generation software, and telecom carriers must deploy stricter identity verification for caller IDs.'
      },
      {
        id: 'case_2',
        title: 'The Hong Kong $25M Corporate CFO Fraud',
        category: 'finance',
        imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
        description: 'A financial employee in a multinational company was tricked into wiring $25 million to scammers after participating in a video conference with deepfaked likenesses of his actual coworkers.',
        timeline: [
          { time: 'Jan 15, 2024', event: 'Scammers collect publicly available videos and audios of company executives from YouTube.' },
          { time: 'Jan 18, 2024', event: 'An employee receives an email requesting urgent, confidential financial transfers.' },
          { time: 'Jan 20, 2024', event: 'A video call is scheduled where fake representations of the CFO and other coworkers discuss the transfer.' },
          { time: 'Feb 02, 2024', event: 'The company discovers the heist after querying the head office about the transactions.' }
        ],
        technologyUsed: ['Real-time Video Synthesis', 'DeepFaceLive', 'AI Voice Clones', 'Phishing and Social Engineering'],
        consequences: '$25.6 million stolen across 15 separate transactions, resulting in severe corporate distress, security audits, and a massive hit to corporate brand trust.',
        lessonsLearned: 'Visual verification is no longer a proof of identity. Businesses must enforce secondary, offline cryptographic confirmation protocols (such as hardware tokens or out-of-band codes) for any large transactions.'
      },
      {
        id: 'case_3',
        title: 'The Taylor Swift Fake Endorsement Scam',
        category: 'celebrities',
        imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
        description: 'Scammers launched a massive advertising campaign on Facebook and Instagram using high-fidelity deepfake video and audio of Taylor Swift falsely endorsing a cookware giveaway scheme.',
        timeline: [
          { time: 'Dec 2023', event: 'AI-generated videos of Taylor Swift discussing Le Creuset cookware appear as sponsored ads.' },
          { time: 'Jan 2024', event: 'Thousands of fans fall victim, losing processing fees up to $90 per claim.' },
          { time: 'Jan 08, 2024', event: 'Le Creuset issues a statement confirming they have no association with the ads.' },
          { time: 'Feb 2024', event: 'Social media platforms deploy advanced detection filters to remove the sponsored ad campaigns.' }
        ],
        technologyUsed: ['Deepfake Video Lip-Syncing', 'Voice Cloning Models (RVC/So-Vits)', 'Paid Ad Spoofing Engines'],
        consequences: 'Financial losses to thousands of consumers, damage to the celebrity\'s reputation, and extreme pressure on social media networks to police paid ad placements.',
        lessonsLearned: 'Advertising networks must verify the identity and permissions of advertisers who use celebrity likenesses in sponsored marketing.'
      },
      {
        id: 'case_4',
        title: 'The President Zelenskyy Fake Surrender',
        category: 'politics',
        imageUrl: 'https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&q=80&w=800',
        description: 'A poorly-rendered deepfake video appeared on a hacked Ukrainian news website, showing President Volodymyr Zelenskyy telling his troops to lay down their arms and surrender to Russia.',
        timeline: [
          { time: 'Mar 16, 2022', event: 'Hackers compromise a Ukrainian news broadcast and scroll a fake message alongside uploading the deepfake video.' },
          { time: 'Mar 16, 2022', event: 'President Zelenskyy releases a real video debunking the fake surrender in under 30 minutes.' },
          { time: 'Mar 17, 2022', event: 'Social networks like Facebook, YouTube, and Twitter remove the video under their manipulative media policies.' }
        ],
        technologyUsed: ['Early GAN-based Face Swapping', 'Hacked Content Management Systems', 'Social Media Amplification Bots'],
        consequences: 'Minor initial confusion, but largely minimized due to pre-emptive warnings by cybersecurity agencies and swift debunking. Highlighted the threat of deepfakes in wartime information environments.',
        lessonsLearned: 'Pre-bunking (educating the public before an event happens) and rapid response channels from leaders are highly effective at neutralizing malicious misinformation.'
      }
    ],
    posts: [
      {
        id: 'post_1',
        title: 'How do you train senior staff to identify voice clones?',
        content: 'We recently conducted a security audit and realized our finance directors are highly vulnerable to AI voice cloning scams. With just 3 seconds of high-quality audio from an interview, someone could clone our CEO\'s voice and call a director. Aside from out-of-band codes, what are the best technical guards or practical red-team training methods to help staff spot cloned voice calls?',
        authorId: 'user_jane',
        authorName: 'analyst_jane',
        createdAt: '2026-07-02T10:00:00Z',
        category: 'Financial Scams',
        likes: ['user_admin'],
        commentsCount: 1,
        reportsCount: 0
      },
      {
        id: 'post_2',
        title: 'Standardizing public key cryptography for media verification',
        content: 'We need to move past "detection" since deepfakes are reaching mathematical perfection. The ultimate solution is signature-based verification. Cameras should sign media on-sensor, and browsers should display a green badge verifying the cryptographically signed chain. Projects like C2PA (Coalition for Content Provenance and Authenticity) are doing great work on this. What are your thoughts on how fast social media will integrate this?',
        authorId: 'user_admin',
        authorName: 'cyber_admin',
        createdAt: '2026-07-02T15:30:00Z',
        category: 'Politics',
        likes: [],
        commentsCount: 1,
        reportsCount: 0
      }
    ],
    comments: [
      {
        id: 'comment_1',
        postId: 'post_1',
        content: 'Great question. Aside from the out-of-band validation (which should be non-negotiable for transactions), we train our staff to ask highly specific, un-scrapable personal/organizational questions. Things like, "What did we have for lunch during yesterday\'s team huddle?" or "What was the code name of the project we discussed in the elevator last Tuesday?" Deepfake audio can\'t easily answer contextual, real-time questions, especially when they need to do a fast lookup on the fly.',
        authorId: 'user_admin',
        authorName: 'cyber_admin',
        createdAt: '2026-07-02T11:15:00Z'
      },
      {
        id: 'comment_2',
        postId: 'post_2',
        content: 'C2PA is definitely the way forward. The issue is adoption speed. Major publishers are starting to implement it, but social media networks might take years due to the processing overhead of verifying digital signatures on millions of uploaded videos every hour. We also need user awareness so they understand what the "signed media" icon actually represents.',
        authorId: 'user_jane',
        authorName: 'analyst_jane',
        createdAt: '2026-07-02T18:00:00Z'
      }
    ],
    reports: []
  };

  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf8');
  }
}

initDatabase();

// Database Helper Methods
function readDB() {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database, resetting...', err);
    initDatabase();
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  }
}

function writeDB(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

const app = express();
app.use(express.json());

// API Authentication Middlewares
function authenticateToken(req: any, res: any, next: any) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Authentication token required' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
}

function requireAdmin(req: any, res: any, next: any) {
  authenticateToken(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin role required to perform this action' });
    }
    next();
  });
}

// REST API Endpoints

// 1. Auth Endpoints
app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email, and password are required' });
  }

  const db = readDB();
  const existingUser = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase() || u.username.toLowerCase() === username.toLowerCase());
  if (existingUser) {
    return res.status(400).json({ error: 'Email or Username already in use' });
  }

  const newUser: User = {
    id: 'user_' + Math.random().toString(36).substr(2, 9),
    username,
    email,
    role: 'user',
    createdAt: new Date().toISOString()
  };

  const passwordHash = bcrypt.hashSync(password, 10);
  db.users.push({ ...newUser, passwordHash });
  writeDB(db);

  const token = jwt.sign({ id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token, user: newUser });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const db = readDB();
  const userRecord = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (!userRecord || !bcrypt.compareSync(password, userRecord.passwordHash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const user: User = {
    id: userRecord.id,
    username: userRecord.username,
    email: userRecord.email,
    role: userRecord.role,
    createdAt: userRecord.createdAt
  };

  const token = jwt.sign({ id: user.id, username: user.username, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user });
});

app.get('/api/auth/me', authenticateToken, (req: any, res) => {
  const db = readDB();
  const userRecord = db.users.find((u: any) => u.id === req.user.id);
  if (!userRecord) {
    return res.status(404).json({ error: 'User not found' });
  }

  const user: User = {
    id: userRecord.id,
    username: userRecord.username,
    email: userRecord.email,
    role: userRecord.role,
    createdAt: userRecord.createdAt
  };
  res.json({ user });
});

// 2. News CRUD
app.get('/api/news', (req, res) => {
  const db = readDB();
  let newsList = [...db.news];
  
  // Filtering and Searching
  const { search, category, page, limit } = req.query;
  if (category) {
    newsList = newsList.filter((n: NewsItem) => n.category === category);
  }
  if (search) {
    const searchStr = String(search).toLowerCase();
    newsList = newsList.filter((n: NewsItem) => 
      n.title.toLowerCase().includes(searchStr) || 
      n.description.toLowerCase().includes(searchStr) ||
      n.content.toLowerCase().includes(searchStr)
    );
  }

  // Sort by publishedAt desc
  newsList.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  // Pagination
  const p = parseInt(page as string) || 1;
  const l = parseInt(limit as string) || 6;
  const total = newsList.length;
  const paginated = newsList.slice((p - 1) * l, p * l);

  res.json({
    news: paginated,
    total,
    page: p,
    limit: l,
    totalPages: Math.ceil(total / l)
  });
});

app.get('/api/news/:id', (req, res) => {
  const db = readDB();
  const newsItem = db.news.find((n: NewsItem) => n.id === req.params.id);
  if (!newsItem) return res.status(404).json({ error: 'News article not found' });

  // Increment views
  newsItem.views += 1;
  writeDB(db);

  res.json(newsItem);
});

app.post('/api/news', requireAdmin, (req, res) => {
  const { title, description, content, category, imageUrl } = req.body;
  if (!title || !description || !content || !category) {
    return res.status(400).json({ error: 'Missing required news fields' });
  }

  const db = readDB();
  const newItem: NewsItem = {
    id: 'news_' + Math.random().toString(36).substr(2, 9),
    title,
    description,
    content,
    category,
    imageUrl: imageUrl || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    publishedAt: new Date().toISOString(),
    views: 0,
    likes: 0,
    author: (req as any).user.username
  };

  db.news.push(newItem);
  writeDB(db);
  res.status(201).json(newItem);
});

app.put('/api/news/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const index = db.news.findIndex((n: NewsItem) => n.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'News article not found' });

  const { title, description, content, category, imageUrl } = req.body;
  db.news[index] = {
    ...db.news[index],
    title: title || db.news[index].title,
    description: description || db.news[index].description,
    content: content || db.news[index].content,
    category: category || db.news[index].category,
    imageUrl: imageUrl || db.news[index].imageUrl
  };

  writeDB(db);
  res.json(db.news[index]);
});

app.delete('/api/news/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const filtered = db.news.filter((n: NewsItem) => n.id !== req.params.id);
  if (filtered.length === db.news.length) {
    return res.status(404).json({ error: 'News article not found' });
  }
  db.news = filtered;
  writeDB(db);
  res.json({ message: 'News article successfully deleted' });
});

// 3. Case Studies CRUD
app.get('/api/cases', (req, res) => {
  const db = readDB();
  res.json(db.caseStudies);
});

app.post('/api/cases', requireAdmin, (req, res) => {
  const { title, category, imageUrl, description, timeline, technologyUsed, consequences, lessonsLearned } = req.body;
  if (!title || !category || !description || !consequences || !lessonsLearned) {
    return res.status(400).json({ error: 'Missing required case study fields' });
  }

  const db = readDB();
  const newCase: CaseStudy = {
    id: 'case_' + Math.random().toString(36).substr(2, 9),
    title,
    category,
    imageUrl: imageUrl || 'https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&q=80&w=800',
    description,
    timeline: timeline || [],
    technologyUsed: technologyUsed || [],
    consequences,
    lessonsLearned
  };

  db.caseStudies.push(newCase);
  writeDB(db);
  res.status(201).json(newCase);
});

app.put('/api/cases/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const index = db.caseStudies.findIndex((c: CaseStudy) => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Case study not found' });

  const { title, category, imageUrl, description, timeline, technologyUsed, consequences, lessonsLearned } = req.body;
  db.caseStudies[index] = {
    ...db.caseStudies[index],
    title: title || db.caseStudies[index].title,
    category: category || db.caseStudies[index].category,
    imageUrl: imageUrl || db.caseStudies[index].imageUrl,
    description: description || db.caseStudies[index].description,
    timeline: timeline || db.caseStudies[index].timeline,
    technologyUsed: technologyUsed || db.caseStudies[index].technologyUsed,
    consequences: consequences || db.caseStudies[index].consequences,
    lessonsLearned: lessonsLearned || db.caseStudies[index].lessonsLearned
  };

  writeDB(db);
  res.json(db.caseStudies[index]);
});

app.delete('/api/cases/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const filtered = db.caseStudies.filter((c: CaseStudy) => c.id !== req.params.id);
  if (filtered.length === db.caseStudies.length) {
    return res.status(404).json({ error: 'Case study not found' });
  }
  db.caseStudies = filtered;
  writeDB(db);
  res.json({ message: 'Case study successfully deleted' });
});

// 4. Forum Posts & Comments
app.get('/api/forum/posts', (req, res) => {
  const db = readDB();
  let posts = [...db.posts];
  const { search, category } = req.query;

  if (category) {
    posts = posts.filter((p: ForumPost) => p.category === category);
  }
  if (search) {
    const searchStr = String(search).toLowerCase();
    posts = posts.filter((p: ForumPost) => 
      p.title.toLowerCase().includes(searchStr) || 
      p.content.toLowerCase().includes(searchStr)
    );
  }

  // Sort by newest
  posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  res.json(posts);
});

app.post('/api/forum/posts', authenticateToken, (req: any, res) => {
  const { title, content, category } = req.body;
  if (!title || !content || !category) {
    return res.status(400).json({ error: 'Title, content, and category are required' });
  }

  const db = readDB();
  const newPost: ForumPost = {
    id: 'post_' + Math.random().toString(36).substr(2, 9),
    title,
    content,
    category,
    authorId: req.user.id,
    authorName: req.user.username,
    createdAt: new Date().toISOString(),
    likes: [],
    commentsCount: 0,
    reportsCount: 0
  };

  db.posts.push(newPost);
  writeDB(db);
  res.status(201).json(newPost);
});

app.post('/api/forum/posts/:id/like', authenticateToken, (req: any, res) => {
  const db = readDB();
  const post = db.posts.find((p: ForumPost) => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const userId = req.user.id;
  const likedIndex = post.likes.indexOf(userId);
  if (likedIndex > -1) {
    post.likes.splice(likedIndex, 1); // Unlike
  } else {
    post.likes.push(userId); // Like
  }

  writeDB(db);
  res.json({ likes: post.likes });
});

app.post('/api/forum/posts/:id/report', authenticateToken, (req: any, res) => {
  const { reason } = req.body;
  if (!reason) return res.status(400).json({ error: 'Reason for report is required' });

  const db = readDB();
  const post = db.posts.find((p: ForumPost) => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  post.reportsCount += 1;

  const newReport: Report = {
    id: 'report_' + Math.random().toString(36).substr(2, 9),
    targetId: req.params.id,
    targetType: 'post',
    reason,
    reportedBy: req.user.id,
    reportedByName: req.user.username,
    createdAt: new Date().toISOString()
  };

  db.reports.push(newReport);
  writeDB(db);

  res.json({ message: 'Post successfully reported' });
});

app.delete('/api/forum/posts/:id', authenticateToken, (req: any, res) => {
  const db = readDB();
  const postIndex = db.posts.findIndex((p: ForumPost) => p.id === req.params.id);
  if (postIndex === -1) return res.status(404).json({ error: 'Post not found' });

  const post = db.posts[postIndex];
  if (req.user.role !== 'admin' && post.authorId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to delete this post' });
  }

  db.posts.splice(postIndex, 1);
  // Delete related comments
  db.comments = db.comments.filter((c: ForumComment) => c.postId !== req.params.id);
  // Delete related reports
  db.reports = db.reports.filter((r: Report) => r.targetId !== req.params.id);

  writeDB(db);
  res.json({ message: 'Post and associated comments successfully deleted' });
});

// Forum Comments Endpoints
app.get('/api/forum/posts/:id/comments', (req, res) => {
  const db = readDB();
  const comments = db.comments.filter((c: ForumComment) => c.postId === req.params.id);
  comments.sort((a: ForumComment, b: ForumComment) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  res.json(comments);
});

app.post('/api/forum/posts/:id/comments', authenticateToken, (req: any, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: 'Comment content is required' });

  const db = readDB();
  const post = db.posts.find((p: ForumPost) => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const newComment: ForumComment = {
    id: 'comment_' + Math.random().toString(36).substr(2, 9),
    postId: req.params.id,
    content,
    authorId: req.user.id,
    authorName: req.user.username,
    createdAt: new Date().toISOString()
  };

  db.comments.push(newComment);
  post.commentsCount += 1;
  writeDB(db);

  res.status(201).json(newComment);
});

app.delete('/api/forum/comments/:id', authenticateToken, (req: any, res) => {
  const db = readDB();
  const commentIndex = db.comments.findIndex((c: ForumComment) => c.id === req.params.id);
  if (commentIndex === -1) return res.status(404).json({ error: 'Comment not found' });

  const comment = db.comments[commentIndex];
  if (req.user.role !== 'admin' && comment.authorId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to delete this comment' });
  }

  const post = db.posts.find((p: ForumPost) => p.id === comment.postId);
  if (post && post.commentsCount > 0) {
    post.commentsCount -= 1;
  }

  db.comments.splice(commentIndex, 1);
  writeDB(db);

  res.json({ message: 'Comment successfully deleted' });
});

// 5. Admin Panel Endpoints
app.get('/api/admin/analytics', requireAdmin, (req, res) => {
  const db = readDB();
  
  const totalNews = db.news.length;
  const totalCases = db.caseStudies.length;
  const totalUsers = db.users.length;
  const totalPosts = db.posts.length;
  const totalComments = db.comments.length;
  const totalReports = db.reports.length;

  // View statistics
  const totalViews = db.news.reduce((sum: number, item: NewsItem) => sum + item.views, 0);

  // Category distributions
  const newsCategoryCounts = db.news.reduce((acc: any, item: NewsItem) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const caseCategoryCounts = db.caseStudies.reduce((acc: any, item: CaseStudy) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  // Recent activities list
  const recentActivities = [
    ...db.news.map((n: any) => ({ type: 'news', text: `News published: "${n.title}"`, date: n.publishedAt })),
    ...db.posts.map((p: any) => ({ type: 'post', text: `Forum post created: "${p.title}"`, date: p.createdAt })),
    ...db.comments.map((c: any) => ({ type: 'comment', text: `Comment added by ${c.authorName}`, date: c.createdAt })),
    ...db.users.map((u: any) => ({ type: 'user', text: `New user registered: "${u.username}"`, date: u.createdAt })),
    ...db.reports.map((r: any) => ({ type: 'report', text: `Abuse report filed on a ${r.targetType}`, date: r.createdAt }))
  ];

  recentActivities.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  res.json({
    metrics: {
      totalNews,
      totalCases,
      totalUsers,
      totalPosts,
      totalComments,
      totalReports,
      totalViews
    },
    distributions: {
      news: newsCategoryCounts,
      cases: caseCategoryCounts
    },
    recentActivities: recentActivities.slice(0, 10)
  });
});

app.get('/api/admin/reports', requireAdmin, (req, res) => {
  const db = readDB();
  res.json(db.reports);
});

app.delete('/api/admin/reports/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const filtered = db.reports.filter((r: Report) => r.id !== req.params.id);
  if (filtered.length === db.reports.length) {
    return res.status(404).json({ error: 'Report not found' });
  }
  db.reports = filtered;
  writeDB(db);
  res.json({ message: 'Report dismissed' });
});

app.get('/api/admin/users', requireAdmin, (req, res) => {
  const db = readDB();
  const users = db.users.map((u: any) => ({
    id: u.id,
    username: u.username,
    email: u.email,
    role: u.role,
    createdAt: u.createdAt
  }));
  res.json(users);
});

app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
  const db = readDB();
  const user = db.users.find((u: any) => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  if (user.role === 'admin') {
    return res.status(400).json({ error: 'Cannot delete admin users' });
  }

  db.users = db.users.filter((u: any) => u.id !== req.params.id);
  // Also clean up user posts and comments
  db.posts = db.posts.filter((p: ForumPost) => p.authorId !== req.params.id);
  db.comments = db.comments.filter((c: ForumComment) => c.authorId !== req.params.id);

  writeDB(db);
  res.json({ message: 'User and all their associated posts/comments successfully deleted' });
});

// Serve frontend assets
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
