export interface Subject {
  id: string;
  name: string;
  icon: string;
  category: 'main' | 'ent';
}

export const subjects: Subject[] = [
  // Основные предметы
  { id: 'math', name: 'Математика', icon: '📐', category: 'main' },
  { id: 'algebra', name: 'Алгебра', icon: '➗', category: 'main' },
  { id: 'geometry', name: 'Геометрия', icon: '📏', category: 'main' },
  { id: 'physics', name: 'Физика', icon: '⚛️', category: 'main' },
  { id: 'chemistry', name: 'Химия', icon: '🧪', category: 'main' },
  { id: 'biology', name: 'Биология', icon: '🧬', category: 'main' },
  { id: 'russian', name: 'Русский язык', icon: '📝', category: 'main' },
  { id: 'kazakh', name: 'Казахский язык', icon: '🇰🇿', category: 'main' },
  { id: 'english', name: 'Английский язык', icon: '🇬🇧', category: 'main' },
  { id: 'history', name: 'История Казахстана', icon: '🏛️', category: 'main' },
  { id: 'world-history', name: 'Всемирная история', icon: '🌍', category: 'main' },
  { id: 'geography', name: 'География', icon: '🗺️', category: 'main' },
  { id: 'informatics', name: 'Информатика', icon: '💻', category: 'main' },
  { id: 'literature', name: 'Литература', icon: '📚', category: 'main' },
  
  // ЕНТ предметы
  { id: 'ent-math-literacy', name: 'Мат. грамотность (ЕНТ)', icon: '🔢', category: 'ent' },
  { id: 'ent-reading', name: 'Грамотность чтения (ЕНТ)', icon: '📖', category: 'ent' },
  { id: 'ent-history-kz', name: 'История Казахстана (ЕНТ)', icon: '🏛️', category: 'ent' },
  { id: 'ent-math', name: 'Математика (ЕНТ)', icon: '📊', category: 'ent' },
  { id: 'ent-physics', name: 'Физика (ЕНТ)', icon: '⚡', category: 'ent' },
  { id: 'ent-chemistry', name: 'Химия (ЕНТ)', icon: '🔬', category: 'ent' },
  { id: 'ent-biology', name: 'Биология (ЕНТ)', icon: '🦠', category: 'ent' },
  { id: 'ent-geography', name: 'География (ЕНТ)', icon: '🌏', category: 'ent' },
  { id: 'ent-english', name: 'Английский язык (ЕНТ)', icon: '🇺🇸', category: 'ent' },
  { id: 'ent-informatics', name: 'Информатика (ЕНТ)', icon: '🖥️', category: 'ent' },
];

export const grades = [
  { value: '5', label: '5 класс' },
  { value: '6', label: '6 класс' },
  { value: '7', label: '7 класс' },
  { value: '8', label: '8 класс' },
  { value: '9', label: '9 класс' },
  { value: '10', label: '10 класс' },
  { value: '11', label: '11 класс' },
];

export const goals = [
  { value: 'new', label: 'Объяснить новую тему' },
  { value: 'practice', label: 'Отработать на практике' },
  { value: 'test-prep', label: 'Подготовка к контрольной' },

  { value: 'ent', label: 'Подготовка к ЕНТ' },
  { value: 'exam', label: 'Подготовка к экзамену' },
];

export function getSubjectById(id: string): Subject | undefined {
  return subjects.find(s => s.id === id);
}

export function getSubjectName(id: string): string {
  return getSubjectById(id)?.name || 'Математика';
}
