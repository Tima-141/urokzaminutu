import { createClient } from '@supabase/supabase-js';
import type { GeneratedLesson } from './api/dify';

const SUPABASE_URL = 'https://ulbvtyxdmqiujicnmizo.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_mBEkGl1wH64zJe39YjURrQ_sZib6xQp';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface LessonRecord {
  id: string;
  subject: string;
  grade: string;
  topic: string;
  level: string;
  duration: string;
  goal: string;
  result: GeneratedLesson;
  created_at: string;
}

const DAILY_LIMIT = 3;

// Проверить и увеличить счётчик генераций
export async function checkAndIncrementUsage(userId: string): Promise<{ allowed: boolean; remaining: number }> {
  const today = new Date().toISOString().split('T')[0];

  // Пробуем вставить — если уже есть запись за сегодня, будет конфликт
  const { data: existing } = await supabase
    .from('daily_usage')
    .select('count')
    .eq('user_id', userId)
    .eq('date', today)
    .single();

  const currentCount = existing?.count || 0;

  if (currentCount >= DAILY_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  if (existing) {
    // Обновляем счётчик
    await supabase
      .from('daily_usage')
      .update({ count: currentCount + 1 })
      .eq('user_id', userId)
      .eq('date', today);
  } else {
    // Создаём новую запись
    await supabase
      .from('daily_usage')
      .insert({ user_id: userId, date: today, count: 1 });
  }

  return { allowed: true, remaining: DAILY_LIMIT - (currentCount + 1) };
}

// Получить остаток
export async function getRemainingGenerations(userId: string): Promise<number> {
  const today = new Date().toISOString().split('T')[0];

  const { data } = await supabase
    .from('daily_usage')
    .select('count')
    .eq('user_id', userId)
    .eq('date', today)
    .single();

  return Math.max(0, DAILY_LIMIT - (data?.count || 0));
}

// Сохранить урок
export async function saveLesson(
  userId: string,
  params: { subject: string; grade: string; topic: string; level: string; duration: string; goal: string },
  result: GeneratedLesson
): Promise<void> {
  const { error } = await supabase.from('lesson_history').insert({
    user_id: userId,
    subject: params.subject,
    grade: params.grade,
    topic: params.topic,
    level: params.level,
    duration: params.duration,
    goal: params.goal,
    result,
  });
  if (error) console.error('Error saving lesson:', error);
}

// Получить историю
export async function getLessonHistory(userId: string): Promise<LessonRecord[]> {
  const { data, error } = await supabase
    .from('lesson_history')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.error('Error fetching history:', error);
    return [];
  }
  return (data || []) as LessonRecord[];
}

// Удалить урок
export async function deleteLesson(id: string): Promise<void> {
  const { error } = await supabase.from('lesson_history').delete().eq('id', id);
  if (error) console.error('Error deleting lesson:', error);
}
