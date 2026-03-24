// PathFinder Types

export type AcademicStream = 'pcm' | 'pcb' | 'commerce' | 'arts';
export type SubscriptionTier = 'free' | 'pro';
export type UserRole = 'admin' | 'user';

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  avatar_url: string | null;
  stream: AcademicStream | null;
  subscription_tier: SubscriptionTier;
  onboarding_completed: boolean;
  quiz_data?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface RoadmapNode {
  id: string;
  label: string;
  description: string;
  type: 'milestone' | 'exam' | 'college' | 'career';
  position: { x: number; y: number; z: number };
  completed: boolean;
  resources?: { title: string; url: string; type: 'article' | 'video' | 'course' }[];
  color: string;
  size: number;
}

export interface Roadmap {
  id: string;
  user_id: string;
  title: string;
  stream: AcademicStream;
  nodes: RoadmapNode[];
  progress: number;
  created_at: string;
  updated_at: string;
}

export interface Mentor {
  id: string;
  name: string;
  avatar_url: string | null;
  expertise: string[];
  bio: string | null;
  hourly_rate: number;
  is_online: boolean;
  is_premium: boolean;
  rating: number;
  total_sessions: number;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  user_id: string;
  title: string;
  messages: ChatMessage[];
  created_at: string;
  updated_at: string;
}

export interface MentorBooking {
  id: string;
  user_id: string;
  mentor_id: string;
  scheduled_at: string;
  duration_minutes: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  created_at: string;
}

// Stream display names
export const STREAM_LABELS: Record<AcademicStream, string> = {
  pcm: 'PCM (Science - Maths)',
  pcb: 'PCB (Science - Biology)',
  commerce: 'Commerce',
  arts: 'Arts / Humanities',
};

// Stream colors for 3D visualization
export const STREAM_COLORS: Record<AcademicStream, string> = {
  pcm: '#8b5cf6', // Purple
  pcb: '#10b981', // Emerald
  commerce: '#f59e0b', // Amber
  arts: '#ec4899', // Pink
};
