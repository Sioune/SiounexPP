export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Strategy' | 'Product' | 'R&D' | 'Operation';
  industry: 'Finance' | 'E-commerce' | 'Supply Chain' | 'Enterprise';
  status: 'Live' | 'In Dev' | 'Concept';
  isExperienceable: boolean;
  tags: string[];
  image: string;
  summary: string;
  background: string;
  role: string;
  aiIntegration: string;
  process: string;
  reflection: string;
  deliverables: string[];
  stats: { label: string; value: string }[];
}

export interface CareerNode {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  topic: '猎头用工' | '企业AI合作' | '产品体验咨询' | '其他';
  message: string;
  status: 'New' | 'Replied' | 'Spam';
  date: string;
  notes: string;
  aiSuggestedReply?: string;
}

export interface MediaFile {
  id: string;
  name: string;
  url: string;
  type: string;
  size: string;
  uploadedAt: string;
  tags: string[];
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  logo: string;
  status: 'Live' | 'Beta' | 'Internal' | 'Paused' | 'PoC';
  url: string;
  targetUser: string;
  problem: string;
  features: string[];
  screenshot: string;
  demoUrl?: string;
  price: string;
  privacyNote: string;
  changelog: { version: string; date: string; log: string[] }[];
  isFeatured: boolean;
  utmConfig: string;
}

export interface Service {
  id: string;
  name: string;
  targetUser: string;
  problem: string;
  deliverables: string[];
  process: string[];
  duration: string;
  cooperationModel: string;
  relatedCaseId?: string;
  faq: { q: string; a: string }[];
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string; // Markdown formatted
  cover: string;
  type: '行业研判' | '项目复盘' | '工具实践' | '战略方法' | 'AI教育落地';
  tags: string[];
  publishDate: string;
  updateDate: string;
  readTimeMin: number;
  relatedProjectId?: string;
  originalUrl?: string;
}

