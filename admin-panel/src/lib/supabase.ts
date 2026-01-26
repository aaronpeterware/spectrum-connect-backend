import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types for the database
export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  thumbnail_url: string | null;
  order_index: number;
  is_published: boolean;
  is_premium: boolean;
  release_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Module {
  id: string;
  course_id: string;
  title: string;
  description: string;
  icon: string;
  color: string | null;
  week_range: string;
  order_index: number;
  is_published: boolean;
  release_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Lesson {
  id: string;
  module_id: string;
  title: string;
  description: string;
  duration: string;
  xp_reward: number;
  skill_category: string;
  order_index: number;
  is_published: boolean;
  is_premium: boolean;
  release_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface LessonContent {
  id: string;
  lesson_id: string;
  intro: string;
  key_points: string[];
  tips: string[];
  common_mistakes: string[];
  video_url: string | null;
  video_duration: number | null;
  audio_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Scenario {
  id: string;
  lesson_id: string;
  title: string;
  description: string;
  setting: string;
  participants: string[];
  transcript: string;
  duration: string;
  audio_url: string | null;
  video_url: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface KeyMoment {
  id: string;
  scenario_id: string;
  timestamp: string;
  description: string;
  skill_demonstrated: string;
  order_index: number;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  lesson_id: string | null;
  module_id: string | null;
  question: string;
  audio_context: string | null;
  options: string[];
  correct_index: number;
  explanation: string;
  points: number;
  question_type: 'lesson' | 'final_exam' | 'practice_exam';
  order_index: number;
  created_at: string;
  updated_at: string;
}

export interface PracticePrompt {
  id: string;
  lesson_id: string;
  prompt_text: string;
  order_index: number;
  created_at: string;
}

export interface Feedback {
  id: string;
  user_id: string | null;
  user_email: string;
  user_name: string;
  category: 'bug' | 'feature' | 'general' | 'complaint' | 'praise';
  message: string;
  rating: number | null;
  app_version: string;
  device_info: string | null;
  is_read: boolean;
  created_at: string;
}
