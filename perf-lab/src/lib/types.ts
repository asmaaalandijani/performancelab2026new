export interface Upload {
  id: string;
  type: "audio" | "document" | "video";
  name: string;
  date: string;
  aiScore: number;
  aiFeedback: string;
  status: "evaluated" | "pending" | "processing";
  duration?: string;
}

export interface Skill {
  name: string;
  score: number;
}

export interface Teacher {
  id: string;
  name: string;
  avatarColor: string;
  avatarInitials: string;
  school: string;
  grade: "ابتدائي" | "متوسط" | "ثانوي";
  subject: string;
  region: string;
  experience: number;
  performanceScore: number;
  strengths: Skill[];
  weaknesses: Skill[];
  uploads: Upload[];
  joinDate: string;
  email: string;
  phone: string;
  bio: string;
  certifications: string[];
  totalSessions: number;
  aiCoachHours: number;
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  authorRole: string;
  date: string;
  replies: number;
  likes: number;
  views: number;
  category: string;
  pinned?: boolean;
  excerpt: string;
}

export interface CaseStory {
  id: string;
  title: string;
  author: string;
  authorSchool: string;
  authorAvatar: string;
  date: string;
  views: number;
  likes: number;
  summary: string;
  grade: string;
  subject: string;
  tags: string[];
  featured?: boolean;
}

export interface Expert {
  id: string;
  name: string;
  avatarColor: string;
  avatarInitials: string;
  specialization: string;
  bio: string;
  experience: number;
  rating: number;
  reviewCount: number;
  available: boolean;
  certifications: string[];
  sessionCount: number;
}

export interface Practice {
  id: string;
  title: string;
  author: string;
  authorSchool: string;
  authorAvatar: string;
  grade: string;
  subject: string;
  category: string;
  description: string;
  date: string;
  likes: number;
  views: number;
  downloads: number;
  approved: boolean;
  submittedBy: "teacher" | "admin";
  tags: string[];
  fileType: "pdf" | "video" | "audio" | "presentation";
}

export interface AIConversation {
  id: string;
  teacherName: string;
  teacherSchool: string;
  topic: string;
  date: string;
  duration: string;
  summary: string;
  sentimentScore: number;
  category: string;
}

export interface SchoolStats {
  totalTeachers: number;
  activeTeachers: number;
  avgPerformance: number;
  totalAIHours: number;
  topSubjects: { subject: string; count: number }[];
  weeklyActivity: { day: string; sessions: number }[];
  aiTopics: AIConversation[];
}

export interface MoEStats {
  totalSchools: number;
  totalTeachers: number;
  totalHours: number;
  avgPerformance: number;
  regionBreakdown: { region: string; schools: number; teachers: number; hours: number }[];
  monthlyGrowth: { month: string; users: number; hours: number }[];
  topPractices: number;
  activeCoaches: number;
}
