import { makeVideoThumbnail } from '../utils/thumbnails';

export const DEMO_RECOMMENDATIONS = [
  {
    id: 'rec_01',
    topicTitle: 'Spring AI + RAG Evaluation Pipeline with FastAPI & pgvector',
    category: 'AI Engineering',
    format: 'Deep-Dive Build',
    difficulty: 'Intermediate',
    relevanceScore: 94,
    audienceInterestScore: 92,
    historicalMatchScore: 95,
    trendIndicator: 'Rising Fast',
    saved: false,
    explanation:
      'Combines your two highest-retaining themes (Spring Boot + FastAPI AI workflows) while directly answering 42 recent viewer questions on vector search evaluation.',
    reasons: [
      'Your "Building AI Agents with Java, Spring AI & Python FastAPI" video reached 59.8% average retention and 8.1% engagement.',
      '42 comments across the last 3 uploads asked how to evaluate RAG accuracy and avoid hallucinations in production.',
      'Competitors in your tier have published 0 Spring AI + pgvector evaluation guides in the past 60 days.',
      'Strong semantic alignment with your core Java & backend developer audience.',
    ],
    relatedVideos: [
      { id: 'vid_02', title: 'Building AI Agents with Java, Spring AI & Python FastAPI', engagementRate: 8.1 },
      { id: 'vid_07', title: 'PostgreSQL Query Tuning That Saved Our API 800ms', engagementRate: 7.1 },
    ],
    suggestedTitle: 'Production RAG with Spring AI, FastAPI & pgvector (Full Evaluation Guide)',
    suggestedDescription:
      'Build a measurable Retrieval-Augmented Generation service using Spring Boot as your API orchestrator, FastAPI for embedding & evaluation metrics, and PostgreSQL pgvector.',
    keywords: ['spring ai', 'pgvector', 'rag evaluation', 'fastapi ml', 'java ai engineering'],
    suggestedOutline: [
      '00:00 – Demo of live RAG dashboard & faithfulness score',
      '01:30 – Why naive vector search fails in production',
      '04:45 – Setting up pgvector with Spring Data JPA',
      '10:20 – FastAPI evaluation microservice (precision/recall metrics)',
      '17:10 – Caching & latency benchmarks',
      '21:00 – Production checklist & next steps',
    ],
    thumbnailConcept:
      'Split dark canvas: left side shows "0.91 Faithfulness" metric card, right side shows clean Spring Boot -> pgvector -> FastAPI diagram.',
  },
  {
    id: 'rec_02',
    topicTitle: 'Distributed Tracing in Microservices: OpenTelemetry + Grafana Tempo',
    category: 'System Design',
    format: 'Architecture Tutorial',
    difficulty: 'Intermediate',
    relevanceScore: 91,
    audienceInterestScore: 88,
    historicalMatchScore: 92,
    trendIndicator: 'High Demand',
    saved: true,
    explanation:
      'Direct follow-up to your 128K-view Kafka Microservices video, addressing the #1 follow-up request in comments: debugging async message failures.',
    reasons: [
      'Natural sequel to your top-performing November video (128.4K views, 7.3% engagement).',
      '31 viewer comments explicitly requested OpenTelemetry tracing across Kafka consumers.',
      'Observability tutorials show 1.4x higher bookmark/share ratio among senior backend engineers.',
      'Fills an uncovered topic gap compared to 2 tracked competitor channels.',
    ],
    relatedVideos: [
      { id: 'vid_01', title: 'Spring Boot 3.4 Microservices + Kafka: Production Architecture', engagementRate: 7.3 },
      { id: 'vid_03', title: 'System Design for Java Developers in 2026', engagementRate: 7.5 },
    ],
    suggestedTitle: 'Debugging Kafka Microservices with OpenTelemetry & Grafana (Spring Boot 3.4)',
    suggestedDescription:
      'Stop grepping logs across 5 containers. Learn how to propagate trace context through HTTP and Kafka headers using OpenTelemetry, Micrometer, and Grafana Tempo.',
    keywords: ['opentelemetry', 'grafana tempo', 'spring boot observability', 'kafka tracing', 'microservices'],
    suggestedOutline: [
      '00:00 – The broken async order bug (before/after trace)',
      '02:00 – Trace context propagation over Kafka headers',
      '06:30 – Micrometer + OpenTelemetry setup in Spring Boot 3.4',
      '13:15 – Visualizing latency waterfalls in Grafana Tempo',
      '18:40 – Sampling & cost control in production',
    ],
    thumbnailConcept:
      'Dark Grafana trace waterfall bar highlight in violet/green with bold text: "Trace Every Kafka Hop".',
  },
  {
    id: 'rec_03',
    topicTitle: 'React 19 Optimistic UI & JWT Refresh Token Rotation',
    category: 'React & Frontend',
    format: 'Hands-On Coding',
    difficulty: 'Beginner-Friendly',
    relevanceScore: 87,
    audienceInterestScore: 86,
    historicalMatchScore: 85,
    trendIndicator: 'Steady Growth',
    saved: false,
    explanation:
      'Bridges your Spring Security JWT audience (112K views) with your React 19 SaaS series by solving silent token refresh race conditions.',
    reasons: [
      'Your Spring Security + React JWT video continues driving 1,200+ daily search views.',
      'Audience Q&A shows high confusion around concurrent Axios 401 refresh queues.',
      'Practical full-stack integration topics convert well to new subscribers (+4.2% sub conversion).',
      'Matches your core Programming & Technology niche.',
    ],
    relatedVideos: [
      { id: 'vid_05', title: 'JWT Authentication in Spring Security 6 + React (Zero Fluff)', engagementRate: 7.3 },
      { id: 'vid_04', title: 'React 19 + Vite SaaS Dashboard Patterns You Should Use', engagementRate: 6.4 },
    ],
    suggestedTitle: 'Handling Concurrent JWT Refresh Tokens Cleanly in React 19 & Axios',
    suggestedDescription:
      'Fix the dreaded multi-request 401 race condition using an Axios response interceptor queue and React 19 state patterns.',
    keywords: ['jwt refresh token', 'axios interceptor', 'react 19', 'spring security', 'frontend auth'],
    suggestedOutline: [
      '00:00 – Reproducing the 401 refresh race condition',
      '02:45 – Single-flight refresh queue in Axios',
      '08:10 – Integrating HttpOnly refresh cookies with Spring Boot',
      '13:30 – Handling session expiry gracefully in React Router',
    ],
    thumbnailConcept:
      'Clean flow graphic showing 3 parallel API calls -> single refresh lock -> 200 OK green badge.',
  },
  {
    id: 'rec_04',
    topicTitle: 'Java Virtual Threads vs WebFlux: Real Load-Test Benchmarks',
    category: 'Java & Spring Boot',
    format: 'Benchmark & Analysis',
    difficulty: 'Advanced',
    relevanceScore: 84,
    audienceInterestScore: 81,
    historicalMatchScore: 88,
    trendIndicator: 'Rising',
    saved: false,
    explanation:
      'High-interest architectural debate topic where empirical k6 load testing performs strongly with experienced Java engineers.',
    reasons: [
      'Database & latency benchmark videos on your channel average 58% retention.',
      'Frequent debate in comments regarding Java 21+ Virtual Threads vs reactive stacks.',
      'Strong shareability across developer communities and newsletters.',
    ],
    relatedVideos: [
      { id: 'vid_07', title: 'PostgreSQL Query Tuning That Saved Our API 800ms', engagementRate: 7.1 },
    ],
    suggestedTitle: 'Virtual Threads vs Spring WebFlux Under 10,000 Concurrent Requests',
    suggestedDescription:
      'We benchmark Tomcat + Virtual Threads against Netty + WebFlux using k6, PostgreSQL, and simulated downstream latency.',
    keywords: ['java virtual threads', 'spring webflux', 'project loom', 'k6 benchmark', 'spring boot'],
    suggestedOutline: [
      '00:00 – Test harness & hardware setup',
      '03:15 – CPU & memory profiles at 2k / 5k / 10k VUs',
      '09:00 – Where JDBC pinning still bites you',
      '14:20 – Decision matrix for new Spring Boot projects',
    ],
    thumbnailConcept:
      'Side-by-side latency gauge comparing Virtual Threads vs WebFlux with "10K REQ/S" callout.',
  },
];

export const DEMO_CONTENT_IDEAS = [
  {
    id: 'idea_01',
    title: 'Production RAG with Spring AI, FastAPI & pgvector (Full Evaluation Guide)',
    niche: 'Programming & Technology',
    targetAudience: 'Mid-to-Senior Java & Full-Stack Developers',
    contentType: 'Deep-Dive Tutorial',
    tone: 'Practical & Architectural',
    status: 'planned',
    createdAt: '2026-12-02T10:00:00Z',
    titleSuggestions: [
      'Production RAG with Spring AI, FastAPI & pgvector (Full Evaluation Guide)',
      'Stop Guessing AI Accuracy: Evaluating RAG Pipelines with Spring Boot & FastAPI',
      'How to Build & Measure a Real AI Search Backend (Spring AI + pgvector)',
    ],
    description:
      'Walk through building a measurable RAG pipeline where Spring Boot manages orchestration and auth, while a Python FastAPI service computes retrieval precision and faithfulness.',
    keywords: ['spring ai', 'pgvector', 'fastapi', 'rag evaluation', 'java ai'],
    hook: 'Most AI demos look magical on 5 documents and fall apart at 50,000. Today we are building a RAG pipeline you can actually measure.',
    outline: [
      'Live demo of the evaluation dashboard & failure cases',
      'Schema design with pgvector HNSW indexes',
      'Hybrid Spring Boot + FastAPI service boundary',
      'Automated scoring script & CI regression checks',
    ],
    cta: 'Grab the full Docker Compose starter repo below and drop your toughest RAG retrieval edge case in the comments.',
  },
  {
    id: 'idea_02',
    title: 'Debugging Kafka Microservices with OpenTelemetry & Grafana',
    niche: 'Programming & Technology',
    targetAudience: 'Backend Engineers',
    contentType: 'Architecture Tutorial',
    tone: 'Clear & Hands-On',
    status: 'draft',
    createdAt: '2026-11-29T14:20:00Z',
    titleSuggestions: [
      'Debugging Kafka Microservices with OpenTelemetry & Grafana',
      'Distributed Tracing in Spring Boot 3.4 Without Losing Your Mind',
    ],
    description:
      'Trace every HTTP request through asynchronous Kafka topics using OpenTelemetry and Grafana Tempo.',
    keywords: ['opentelemetry', 'kafka', 'grafana tempo', 'spring boot'],
    hook: 'When an async Kafka consumer fails silently at 2 AM, logs alone will not save you—distributed traces will.',
    outline: [
      'Reproducing a dropped event across 3 services',
      'Adding Micrometer OTel bridge',
      'Inspecting spans in Grafana Tempo',
    ],
    cta: 'Subscribe for next week’s video on alerting and SLO burn rates.',
  },
  {
    id: 'idea_03',
    title: 'JWT Authentication in Spring Security 6 + React',
    niche: 'Programming & Technology',
    targetAudience: 'Full-Stack Developers',
    contentType: 'Step-by-Step Build',
    tone: 'Zero-Fluff',
    status: 'published',
    createdAt: '2026-10-25T09:00:00Z',
    titleSuggestions: ['JWT Authentication in Spring Security 6 + React (Zero Fluff)'],
    description: 'End-to-end JWT flow with Spring Security 6 and React Axios interceptors.',
    keywords: ['spring security 6', 'jwt', 'react'],
    hook: 'Let’s wire up production-safe JWT authentication between Spring Security 6 and React in under 25 minutes.',
    outline: ['SecurityFilterChain config', 'Token issuance', 'React Axios interceptor'],
    cta: 'Check out the GitHub repository linked in the description.',
  },
];

export const DEMO_AUDIENCE = {
  overview: {
    returningViewersPct: 61.4,
    newViewersPct: 38.6,
    avgCommentsPerVideo: 492,
    commentResponseRate: 24.5,
    ageGroups: [
      { range: '18–24', percentage: 27.4 },
      { range: '25–34', percentage: 46.8 },
      { range: '35–44', percentage: 18.2 },
      { range: '45–54', percentage: 5.4 },
      { range: '55+', percentage: 2.2 },
    ],
    genderDistribution: [
      { label: 'Male', percentage: 81.2 },
      { label: 'Female', percentage: 17.6 },
      { label: 'User-specified / Other', percentage: 1.2 },
    ],
    geographies: [
      { country: 'United States', code: 'US', percentage: 28.4, views: 210980 },
      { country: 'India', code: 'IN', percentage: 21.7, views: 161210 },
      { country: 'Germany', code: 'DE', percentage: 9.8, views: 72804 },
      { country: 'United Kingdom', code: 'GB', percentage: 8.6, views: 63889 },
      { country: 'Canada', code: 'CA', percentage: 6.4, views: 47545 },
      { country: 'Brazil', code: 'BR', percentage: 4.9, views: 36402 },
    ],
  },
  sentiment: {
    positive: 74.2,
    neutral: 18.6,
    negative: 7.2,
    analyzedComments: 6260,
    trend: [
      { week: 'Wk 1', positive: 71, neutral: 20, negative: 9 },
      { week: 'Wk 2', positive: 73, neutral: 19, negative: 8 },
      { week: 'Wk 3', positive: 75, neutral: 18, negative: 7 },
      { week: 'Wk 4', positive: 74, neutral: 19, negative: 7 },
    ],
  },
  topics: [
    { topic: 'Spring Boot & Microservices', mentions: 1420, sentiment: 'positive', growth: '+28%' },
    { topic: 'AI Agents & FastAPI', mentions: 980, sentiment: 'positive', growth: '+64%' },
    { topic: 'JWT & Security Flows', mentions: 760, sentiment: 'positive', growth: '+19%' },
    { topic: 'Docker & Deployment', mentions: 540, sentiment: 'neutral', growth: '+12%' },
    { topic: 'React 19 State Patterns', mentions: 490, sentiment: 'positive', growth: '+22%' },
    { topic: 'Audio / Intro Pacing', mentions: 135, sentiment: 'negative', growth: '-8%' },
  ],
  questions: [
    {
      id: 'q1',
      question: 'How do you handle JWT refresh token rotation when multiple React API calls fire simultaneously?',
      frequency: 38,
      sourceVideo: 'JWT Authentication in Spring Security 6 + React',
      intent: 'Implementation Help',
    },
    {
      id: 'q2',
      question: 'Can we evaluate RAG retrieval quality automatically inside FastAPI before returning answers?',
      frequency: 42,
      sourceVideo: 'Building AI Agents with Java, Spring AI & Python FastAPI',
      intent: 'Content Request',
    },
    {
      id: 'q3',
      question: 'How do you trace a failed Kafka message back to the original REST request in Spring Boot?',
      frequency: 31,
      sourceVideo: 'Spring Boot 3.4 Microservices + Kafka',
      intent: 'Debugging / Observability',
    },
    {
      id: 'q4',
      question: 'Are Java 21 Virtual Threads enough to replace WebFlux for standard REST + Postgres APIs?',
      frequency: 27,
      sourceVideo: 'System Design for Java Developers in 2026',
      intent: 'Architecture Comparison',
    },
  ],
  interests: [
    { label: 'Practical Java & Spring Boot Tutorials', score: 94 },
    { label: 'Production AI Engineering (RAG & Agents)', score: 89 },
    { label: 'Distributed Systems & Observability', score: 85 },
    { label: 'Full-Stack React + Backend Auth', score: 78 },
    { label: 'Database Indexing & Performance', score: 74 },
  ],
  aiSummary:
    'Your audience is increasingly concentrated around practical Java & Spring Boot backend engineering paired with applied Python AI services. Commenters consistently reward end-to-end production code over high-level summaries and frequently request observability and RAG evaluation follow-ups.',
};

export const DEMO_COMPETITORS = [
  {
    id: 'comp_01',
    name: 'JavaMastery Lab',
    handle: '@JavaMasteryLab',
    initials: 'JM',
    avatarBg: 'from-emerald-500 to-teal-600',
    subscribers: 215000,
    totalPublicViews: 14800000,
    publicVideoCount: 248,
    uploadsPerMonth: 6.5,
    avgPublicViewsPerVideo: 59600,
    topVideos: [
      { title: 'Spring Boot 3 + Kubernetes Deployment Blueprint', views: 245000, published: '2026-10-12' },
      { title: 'Java 23 Features Every Backend Engineer Needs', views: 162000, published: '2026-11-04' },
    ],
    popularTopics: ['Spring Boot', 'Kubernetes', 'Java Concurrency', 'gRPC'],
    categoryMix: {
      'Java & Spring Boot': 52,
      'System Design': 22,
      'DevOps & Docker': 18,
      'AI Engineering': 8,
    },
    // Private metrics are explicitly unavailable for public competitor channels
    privateMetricsAvailable: false,
  },
  {
    id: 'comp_02',
    name: 'BuildScale Engineering',
    handle: '@BuildScaleEng',
    initials: 'BS',
    avatarBg: 'from-amber-500 to-orange-600',
    subscribers: 184000,
    totalPublicViews: 9320000,
    publicVideoCount: 132,
    uploadsPerMonth: 4.2,
    avgPublicViewsPerVideo: 70600,
    topVideos: [
      { title: 'Designing a Rate Limiter at 100K RPS', views: 310000, published: '2026-11-01' },
      { title: 'Redis vs Valkey: Architecture Deep Dive', views: 148000, published: '2026-11-19' },
    ],
    popularTopics: ['System Design', 'Redis', 'Event Sourcing', 'Kafka'],
    categoryMix: {
      'Java & Spring Boot': 18,
      'System Design': 48,
      'DevOps & Docker': 14,
      'AI Engineering': 20,
    },
    privateMetricsAvailable: false,
  },
  {
    id: 'comp_03',
    name: 'FullStackForge',
    handle: '@FullStackForge',
    initials: 'FF',
    avatarBg: 'from-violet-500 to-pink-600',
    subscribers: 118000,
    totalPublicViews: 5120000,
    publicVideoCount: 190,
    uploadsPerMonth: 8.0,
    avgPublicViewsPerVideo: 26900,
    topVideos: [
      { title: 'Next.js vs Vite + React 19 in Production', views: 112000, published: '2026-11-14' },
      { title: 'FastAPI Background Workers Explained', views: 88000, published: '2026-10-28' },
    ],
    popularTopics: ['React 19', 'FastAPI', 'TypeScript', 'PostgreSQL'],
    categoryMix: {
      'Java & Spring Boot': 6,
      'System Design': 14,
      'DevOps & Docker': 16,
      'AI Engineering': 28,
      'React & Frontend': 36,
    },
    privateMetricsAvailable: false,
  },
];

export const COMPETITOR_TOPIC_GAPS = [
  {
    topic: 'Kubernetes Operators & Helm for Spring Boot',
    competitorCoverage: 'Covered by 2 of 3 competitors (avg 138K public views)',
    yourCoverage: '0 videos published',
    opportunityLevel: 'High',
  },
  {
    topic: 'gRPC Microservices in Java vs REST',
    competitorCoverage: 'Covered frequently by JavaMastery Lab',
    yourCoverage: '0 videos published',
    opportunityLevel: 'Medium-High',
  },
  {
    topic: 'Event Sourcing & CQRS Patterns',
    competitorCoverage: 'High engagement on BuildScale Engineering',
    yourCoverage: 'Mentioned briefly in 1 video',
    opportunityLevel: 'High',
  },
];

export const DEMO_REPORTS = [
  {
    id: 'rep_01',
    title: 'Weekly Channel Intelligence Digest',
    type: 'Weekly',
    dateRange: 'Nov 27 – Dec 04, 2026',
    generatedAt: '2026-12-04T08:00:00Z',
    status: 'Ready',
    highlights: {
      views: 184200,
      subscriberNet: '+2,840',
      topVideo: 'System Design for Java Developers in 2026',
      engagementRate: '6.8%',
    },
    aiSummary:
      'Channel views rose 14.8% week-over-week led by System Design and Spring AI uploads. Returning viewer share reached 61.4%.',
    sections: [
      'Channel Growth & Velocity Summary',
      'Top 5 Videos by Retention & Engagement',
      'Comment Sentiment & Top Audience Questions',
      'Next-Week Recommended Upload Schedule',
    ],
  },
  {
    id: 'rep_02',
    title: 'November 2026 Monthly Growth & AI Strategy Report',
    type: 'Monthly',
    dateRange: 'Nov 01 – Nov 30, 2026',
    generatedAt: '2026-12-01T09:30:00Z',
    status: 'Ready',
    highlights: {
      views: 742900,
      subscriberNet: '+9,640',
      topVideo: 'Spring Boot 3.4 Microservices + Kafka: Production Architecture',
      engagementRate: '6.4%',
    },
    aiSummary:
      'November marked your strongest monthly subscriber growth (+9,640) driven by deep-dive backend tutorials and cross-stack AI engineering content.',
    sections: [
      '30-Day Performance vs October Baseline',
      'Traffic Source & Search Discovery Shift',
      'Category ROI Breakdown',
      'Competitor Benchmark Snapshot',
    ],
  },
  {
    id: 'rep_03',
    title: 'Audience Sentiment & Topic Demand Report',
    type: 'Audience',
    dateRange: 'Last 90 Days',
    generatedAt: '2026-11-28T14:15:00Z',
    status: 'Ready',
    highlights: {
      views: 2140500,
      subscriberNet: '+24,300',
      topVideo: 'JWT Authentication in Spring Security 6 + React',
      engagementRate: '6.2%',
    },
    aiSummary:
      '74.2% positive comment sentiment across 16,310 comments. Top unmet demand centers on RAG evaluation and OpenTelemetry distributed tracing.',
    sections: [
      'Sentiment Distribution & Trend',
      'Extracted Viewer Questions (Top 20)',
      'Returning vs New Viewer Retention',
    ],
  },
];

export const DEMO_STRATEGY_ROADMAP = [
  {
    week: 'Week 1 (Dec 7 – Dec 13)',
    slot: 'Tuesday 15:00 UTC',
    title: 'Production RAG with Spring AI, FastAPI & pgvector',
    pillar: 'AI Engineering',
    goal: 'Capture surging RAG evaluation demand (+64% comment growth)',
    status: 'Scheduled',
  },
  {
    week: 'Week 2 (Dec 14 – Dec 20)',
    slot: 'Thursday 15:00 UTC',
    title: 'Debugging Kafka Microservices with OpenTelemetry & Grafana',
    pillar: 'Java & Spring Boot',
    goal: 'Chain returning viewers from your 128K-view Kafka tutorial',
    status: 'Planned',
  },
  {
    week: 'Week 3 (Dec 21 – Dec 27)',
    slot: 'Tuesday 15:00 UTC',
    title: 'Handling Concurrent JWT Refresh Tokens in React 19 & Axios',
    pillar: 'React & Frontend',
    goal: 'Convert Spring Security search traffic into full-stack subscribers',
    status: 'Drafting',
  },
  {
    week: 'Week 4 (Dec 28 – Jan 03)',
    slot: 'Thursday 15:00 UTC',
    title: 'Virtual Threads vs WebFlux: 10K Req/s Benchmark',
    pillar: 'System Design',
    goal: 'High-share engineering benchmark for Q1 growth',
    status: 'Backlog',
  },
];
