// API Client для генерации уроков
// Text Generator с input form

const DIFY_API_KEY = 'app-DF7X5zSBXDbrGcMNHG6NPtpa';
const DIFY_API_URL = 'https://api.dify.ai/v1/completion-messages';

export interface LessonParams {
  grade: string;
  topic: string;
  level: string;
  duration: string;
  goal: string;
  subject?: string;
}

export interface GeneratedLesson {
  topic: string;
  grade: string;
  level: string;
  duration: string;
  goal: string;
  explanation: string;
  plan: { time: string; activity: string }[];
  tasks: { number: number; text: string; answer: string; difficulty: string }[];
  homework: { number: number; text: string; answer: string }[];
  test: { number: number; question: string; options: string[]; correct: string }[];
  parentReport: string;
}

function buildPrompt(params: LessonParams): string {
  const levelDescription = 
    params.level === 'Слабый' 
      ? 'Ученик слабый — простые задания, подробные объяснения.'
      : params.level === 'Сильный'
      ? 'Ученик сильный — сложные задания, олимпиадные задачи.'
      : 'Ученик среднего уровня — стандартная сложность.';

  const goalDescription: Record<string, string> = {
    'new': 'Объяснить новую тему',
    'practice': 'Отработать на практике',
    'test-prep': 'Подготовка к контрольной',
    'ent': 'Подготовка к ЕНТ',
    'exam': 'Подготовка к экзамену',
  };

  return `Предмет: ${params.subject || 'Математика'}
Класс: ${params.grade}
Тема: ${params.topic}
Уровень: ${params.level} (${levelDescription})
Длительность: ${params.duration} минут
Цель: ${goalDescription[params.goal] || params.goal}

Создай материалы для урока в JSON:
{
  "goal": "цель урока",
  "explanation": "объяснение темы простыми словами (3-5 абзацев)",
  "plan": [{"time": "0-5 мин", "activity": "описание"}],
  "tasks": [{"number": 1, "text": "задание", "answer": "ответ", "difficulty": "Базовый"}],
  "homework": [{"number": 1, "text": "задание", "answer": "ответ"}],
  "test": [{"number": 1, "question": "вопрос", "options": ["а)", "б)", "в)", "г)"], "correct": "а"}],
  "parentReport": "отчёт для родителей"
}

План: ${params.duration === '45' ? '5' : params.duration === '60' ? '6' : '8'} этапов
Задания: 7 штук
Домашка: 4 задания
Тест: 12 вопросов

Только JSON.`;
}

export async function generateLesson(params: LessonParams): Promise<GeneratedLesson> {
  const prompt = buildPrompt(params);
  
  console.log('Отправляем запрос в Dify...');

  // Передаём через inputs.query (для Text Generator с input form)
  const response = await fetch(DIFY_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${DIFY_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: {
        query: prompt,
      },
      response_mode: 'blocking',
      user: 'user-' + Date.now(),
    }),
  });

  const responseText = await response.text();
  console.log('Dify response status:', response.status);
  console.log('Dify response:', responseText);

  if (!response.ok) {
    throw new Error(`Dify API Error: ${response.status} - ${responseText}`);
  }

  const data = JSON.parse(responseText);
  let answerText = data.answer || '';
  
  console.log('Answer text:', answerText);
  
  // Убираем markdown
  answerText = answerText
    .replace(/```json\n?/gi, '')
    .replace(/```\n?/g, '')
    .trim();
  
  // Ищем JSON в ответе
  const jsonMatch = answerText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('AI не вернул JSON. Ответ: ' + answerText.substring(0, 200));
  }
  
  const parsed = JSON.parse(jsonMatch[0]);
  
  return {
    topic: params.topic,
    grade: params.grade,
    level: params.level,
    duration: params.duration,
    goal: parsed.goal || '',
    explanation: parsed.explanation || '',
    plan: parsed.plan || [],
    tasks: parsed.tasks || [],
    homework: parsed.homework || [],
    test: parsed.test || [],
    parentReport: parsed.parentReport || '',
  };
}
