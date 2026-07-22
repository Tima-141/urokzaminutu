import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { generateLesson, type GeneratedLesson } from '../api/dify';
import { subjects, grades, getSubjectName } from '../data/subjects';
import { useLang } from '../i18n/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { saveLesson, getLessonHistory, deleteLesson, checkAndIncrementUsage, getRemainingGenerations, type LessonRecord } from '../supabase';
import LangSwitch from '../components/LangSwitch';
import AuthModal from '../components/AuthModal';

export default function GeneratorPage() {
  const { t } = useLang();
  const { user, loading: authLoading, signOut } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [tab, setTab] = useState<'generator' | 'history'>('generator');

  // Generator state
  const [subject, setSubject] = useState('math');
  const [grade, setGrade] = useState('7');
  const [topic, setTopic] = useState('');
  const [level, setLevel] = useState('medium');
  const [duration, setDuration] = useState('60');
  const [goal, setGoal] = useState('new');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GeneratedLesson | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [remaining, setRemaining] = useState<number>(3);
  const resultRef = useRef<HTMLDivElement>(null);

  // History state
  const [history, setHistory] = useState<LessonRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const levelLabels: Record<string, string> = { weak: 'Слабый', medium: 'Средний', strong: 'Сильный' };
  const mainSubjects = subjects.filter(s => s.category === 'main');
  const entSubjects = subjects.filter(s => s.category === 'ent');

  // Load remaining on mount
  useEffect(() => {
    if (user) {
      getRemainingGenerations(user.id).then(setRemaining);
    }
  }, [user]);

  // Load history when switching to tab
  useEffect(() => {
    if (tab === 'history' && user) {
      loadHistory();
    }
  }, [tab, user]);

  const loadHistory = async () => {
    if (!user) return;
    setHistoryLoading(true);
    const data = await getLessonHistory(user.id);
    setHistory(data);
    setHistoryLoading(false);
  };

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    if (!user) return;
    
    // Проверяем лимит
    const { allowed, remaining: newRemaining } = await checkAndIncrementUsage(user.id);
    setRemaining(newRemaining);
    
    if (!allowed) {
      setError('Достигнут лимит — 3 генерации в день. Попробуйте завтра!');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError(null);
    setSaved(false);

    const subjectName = getSubjectName(subject);
    const fullTopic = `${subjectName}: ${topic.trim()}`;
    const params = { grade, topic: fullTopic, level: levelLabels[level], duration, goal, subject: subjectName };

    try {
      const aiResult = await generateLesson(params);
      setResult(aiResult);

      // Автосохранение в историю
      if (user) {
        await saveLesson(user.id, { subject: subjectName, grade, topic: topic.trim(), level: levelLabels[level], duration, goal }, aiResult);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
      setError(`Ошибка AI: ${message}`);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (result && resultRef.current) resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [result]);

  const handleCopy = () => {
    if (!result) return;
    navigator.clipboard.writeText(formatResultAsText(result)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleNewLesson = () => { setTopic(''); setResult(null); setError(null); setSaved(false); };

  const openFromHistory = (record: LessonRecord) => {
    setResult(record.result);
    setTab('generator');
  };

  const handleDeleteHistory = async (id: string) => {
    await deleteLesson(id);
    setHistory(prev => prev.filter(h => h.id !== id));
  };

  const getDifficultyColor = (d: string) => {
    const map: Record<string, string> = { 'Лёгкий': 'bg-green-100 text-green-700', 'Базовый': 'bg-blue-100 text-blue-700', 'Средний': 'bg-yellow-100 text-yellow-700', 'Сложный': 'bg-orange-100 text-orange-700', 'Повышенный': 'bg-red-100 text-red-700', 'Олимпиадный': 'bg-purple-100 text-purple-700' };
    return map[d] || 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 sm:h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg sm:rounded-xl flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-md">У</div>
            <span className="text-base sm:text-lg font-bold text-primary-900">УрокЗа<span className="text-primary-600">Минуту</span></span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch />
            {user && (
              <div className="flex items-center gap-2">
                {user.avatar && <img src={user.avatar} alt="" className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-slate-200" />}
                <span className="hidden sm:inline text-xs text-slate-500 max-w-[120px] truncate">{user.name}</span>
                <button onClick={signOut} className="text-[10px] sm:text-xs text-slate-400 hover:text-red-500 transition-colors cursor-pointer">{t('auth.logout')}</button>
              </div>
            )}
            <Link to="/" className="text-xs sm:text-sm text-slate-500 hover:text-primary-600 transition-colors flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              <span className="hidden sm:inline">{t('gen.back')}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Auth gate */}
        {!authLoading && !user && (
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8 sm:p-12 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary-100 rounded-2xl sm:rounded-3xl flex items-center justify-center text-3xl sm:text-4xl mx-auto mb-4 sm:mb-6">🔐</div>
            <h2 className="text-xl sm:text-2xl font-bold text-primary-900 mb-2">{t('auth.title')}</h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-6">{t('auth.subtitle')}</p>
            <button onClick={() => setShowAuth(true)} className="inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-green-600 text-white text-base sm:text-lg font-semibold rounded-xl hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              {t('auth.google_btn')}
            </button>
          </div>
        )}

        {authLoading && (
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-12 text-center">
            <div className="w-12 h-12 border-4 border-primary-200 rounded-full animate-spin border-t-primary-600 mx-auto" />
          </div>
        )}

        {/* Content when authed */}
        {!authLoading && user && (
          <>
            {/* Tabs */}
            <div className="flex gap-1 bg-slate-200/80 rounded-xl p-1 mb-4 sm:mb-6 max-w-xs">
              <button onClick={() => setTab('generator')} className={`flex-1 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${tab === 'generator' ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                🤖 {t('history.tab_generator')}
              </button>
              <button onClick={() => setTab('history')} className={`flex-1 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${tab === 'history' ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                📂 {t('history.tab_history')}
              </button>
            </div>

            {/* History tab */}
            {tab === 'history' && (
              <div className="space-y-3 sm:space-y-4">
                <h2 className="text-lg sm:text-xl font-bold text-primary-900">{t('history.title')}</h2>
                {historyLoading && (
                  <div className="bg-white rounded-xl p-8 text-center">
                    <div className="w-10 h-10 border-4 border-primary-200 rounded-full animate-spin border-t-primary-600 mx-auto" />
                  </div>
                )}
                {!historyLoading && history.length === 0 && (
                  <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200 p-8 sm:p-12 text-center">
                    <div className="text-4xl mb-3">📂</div>
                    <p className="text-sm sm:text-base text-slate-500">{t('history.empty')}</p>
                  </div>
                )}
                {!historyLoading && history.map((record) => (
                  <div key={record.id} className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1.5">
                          <span className="bg-primary-100 text-primary-700 text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full">{record.subject}</span>
                          <span className="bg-slate-100 text-slate-600 text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full">{record.grade} {t('gen.class')}</span>
                          <span className="bg-slate-100 text-slate-600 text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full">{record.level}</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-semibold text-primary-900 truncate">{record.topic}</h3>
                        <p className="text-[10px] sm:text-xs text-slate-400 mt-1">
                          {new Date(record.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => openFromHistory(record)} className="px-3 sm:px-4 py-1.5 sm:py-2 bg-primary-600 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors cursor-pointer">
                          {t('history.open')}
                        </button>
                        <button onClick={() => handleDeleteHistory(record.id)} className="px-2 sm:px-3 py-1.5 sm:py-2 bg-red-50 text-red-500 text-xs sm:text-sm font-medium rounded-lg hover:bg-red-100 transition-colors cursor-pointer">
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Generator tab */}
            {tab === 'generator' && (
              <div className="grid lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
                {/* Form */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6 lg:p-8 lg:sticky lg:top-24">
                    <h2 className="text-lg sm:text-xl font-bold text-primary-900 mb-0.5 sm:mb-1">{t('gen.title')}</h2>
                    <p className="text-xs sm:text-sm text-slate-500 mb-4 sm:mb-6">{t('gen.subtitle')}</p>

                    <div className="space-y-3 sm:space-y-4">
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-primary-900 mb-1.5 sm:mb-2">{t('gen.subject')}</label>
                        <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                          <optgroup label={t('gen.main_subjects')}>{mainSubjects.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}</optgroup>
                          <optgroup label={t('gen.ent_subjects')}>{entSubjects.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}</optgroup>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-primary-900 mb-1.5 sm:mb-2">{t('gen.grade')}</label>
                        <select value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                          {grades.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-primary-900 mb-1.5 sm:mb-2">{t('gen.topic')}</label>
                        <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder={t('gen.topic_placeholder')} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-primary-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500" />
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-primary-900 mb-1.5 sm:mb-2">{t('gen.level')}</label>
                        <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                          <option value="weak">{t('gen.level_weak')}</option>
                          <option value="medium">{t('gen.level_medium')}</option>
                          <option value="strong">{t('gen.level_strong')}</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-primary-900 mb-1.5 sm:mb-2">{t('gen.duration')}</label>
                        <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                          <option value="45">45 {t('gen.minutes')}</option>
                          <option value="60">60 {t('gen.minutes')}</option>
                          <option value="90">90 {t('gen.minutes')}</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-primary-900 mb-1.5 sm:mb-2">{t('gen.goal')}</label>
                        <select value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-sm sm:text-base text-primary-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                          <option value="new">{t('gen.goal_new')}</option>
                          <option value="practice">{t('gen.goal_practice')}</option>
                          <option value="test-prep">{t('gen.goal_test')}</option>
                          <option value="ent">{t('gen.goal_ent')}</option>
                          <option value="exam">{t('gen.goal_exam')}</option>
                        </select>
                      </div>

                      <button onClick={handleGenerate} disabled={isLoading || !topic.trim() || remaining <= 0} className="w-full py-3 sm:py-4 bg-green-600 text-white text-base sm:text-lg font-bold rounded-xl hover:bg-green-700 transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed active:translate-y-0 cursor-pointer">
                        {isLoading ? <span className="flex items-center justify-center gap-2"><svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>{t('gen.btn_loading')}</span> : t('gen.btn')}
                      </button>

                      <div className="space-y-1 text-center">
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-green-600 font-medium">
                          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                          {t('gen.free_badge')}
                        </span>
                        <div className={`text-xs font-medium ${remaining > 0 ? 'text-slate-500' : 'text-red-500'}`}>
                          {remaining > 0
                            ? `Осталось ${remaining} из 3 генераций сегодня`
                            : 'Лимит исчерпан — завтра будет снова 3 ✨'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Result */}
                <div className="lg:col-span-3" ref={resultRef}>
                  {/* Saved notification */}
                  {saved && (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-3 sm:p-4 mb-4 flex items-center gap-2 text-green-700 text-sm font-medium animate-pulse">
                      ✅ {t('history.saved')}
                    </div>
                  )}

                  {!result && !isLoading && (
                    <div className="space-y-4">
                      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4"><div className="flex items-start gap-3"><span className="text-xl shrink-0">❌</span><p className="text-red-800 text-sm">{error}</p></div></div>}
                      <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200 p-8 sm:p-12 text-center min-h-[300px] flex flex-col items-center justify-center">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-100 rounded-xl sm:rounded-2xl flex items-center justify-center text-3xl sm:text-4xl mb-4 sm:mb-6">🤖</div>
                        <h3 className="text-base sm:text-xl font-bold text-primary-900 mb-1 sm:mb-2">{t('gen.placeholder_title')}</h3>
                        <p className="text-xs sm:text-sm text-slate-500 max-w-md">{t('gen.placeholder_text')}</p>
                      </div>
                    </div>
                  )}

                  {isLoading && (
                    <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200 p-8 sm:p-12 text-center min-h-[300px] flex flex-col items-center justify-center">
                      <div className="relative mb-4 sm:mb-6"><div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-primary-200 rounded-full animate-spin border-t-primary-600"/><div className="absolute inset-0 flex items-center justify-center text-xl sm:text-2xl">🤖</div></div>
                      <h3 className="text-base sm:text-xl font-bold text-primary-900 mb-1 sm:mb-2">{t('gen.loading_title')}</h3>
                      <p className="text-xs sm:text-sm text-slate-500">{t('gen.loading_text')}</p>
                      <div className="mt-6 flex gap-1.5 justify-center"><div className="w-2.5 h-2.5 bg-primary-500 rounded-full animate-bounce" style={{animationDelay:'0s'}}/><div className="w-2.5 h-2.5 bg-primary-500 rounded-full animate-bounce" style={{animationDelay:'0.15s'}}/><div className="w-2.5 h-2.5 bg-primary-500 rounded-full animate-bounce" style={{animationDelay:'0.3s'}}/></div>
                    </div>
                  )}

                  {result && !isLoading && (
                    <div className="space-y-4 sm:space-y-6">
                      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4"><div className="flex items-start gap-3"><span className="text-xl shrink-0">❌</span><p className="text-red-800 text-sm">{error}</p></div></div>}

                      <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-white shadow-lg">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                          <span className="bg-white/20 px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm font-medium">{result.grade} {t('gen.class')}</span>
                          <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm font-medium ${result.level==='Слабый'?'bg-green-400/30':result.level==='Сильный'?'bg-purple-400/30':'bg-white/20'}`}>{result.level}</span>
                          <span className="bg-white/20 px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm font-medium">{result.duration} {t('gen.minutes')}</span>
                        </div>
                        <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold">{result.topic}</h2>
                      </div>

                      <Card icon="🎯" title={t('res.goal')}><p className="text-xs sm:text-sm lg:text-base text-slate-700 leading-relaxed">{result.goal}</p></Card>
                      <Card icon="💡" title={t('res.explanation')}><div className="text-xs sm:text-sm lg:text-base text-slate-700 leading-relaxed whitespace-pre-line">{result.explanation}</div></Card>

                      {result.plan?.length > 0 && <Card icon="📋" title={t('res.plan')}><div className="space-y-2 sm:space-y-3">{result.plan.map((item,i)=>(<div key={i} className="flex items-start gap-2 sm:gap-4"><span className="text-[10px] sm:text-sm text-primary-600 font-mono font-semibold w-16 sm:w-20 shrink-0 bg-primary-50 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg text-center">{item.time}</span><span className="text-xs sm:text-sm text-slate-700">{item.activity}</span></div>))}</div></Card>}

                      {result.tasks?.length > 0 && <Card icon="✏️" title={`${t('res.tasks')} (${result.tasks.length})`}><div className="space-y-2 sm:space-y-3">{result.tasks.map(task=>(<div key={task.number} className="bg-slate-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><div className="flex items-start gap-2 sm:gap-3"><span className="w-6 h-6 sm:w-7 sm:h-7 bg-primary-100 text-primary-700 rounded-lg flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">{task.number}</span><div className="flex-1 min-w-0"><div className="flex items-start justify-between gap-2 mb-1"><p className="text-xs sm:text-sm text-slate-800 font-medium">{task.text}</p>{task.difficulty&&<span className={`text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5 rounded-full shrink-0 ${getDifficultyColor(task.difficulty)}`}>{task.difficulty}</span>}</div><p className="text-[10px] sm:text-sm text-green-600 font-medium">{t('res.answer')}: {task.answer}</p></div></div></div>))}</div></Card>}

                      {result.homework?.length > 0 && <Card icon="📝" title={`${t('res.homework')} (${result.homework.length})`}><div className="space-y-2 sm:space-y-3">{result.homework.map(hw=>(<div key={hw.number} className="bg-amber-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><div className="flex items-start gap-2 sm:gap-3"><span className="w-6 h-6 sm:w-7 sm:h-7 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center text-xs sm:text-sm font-bold shrink-0">{hw.number}</span><div className="flex-1 min-w-0"><p className="text-xs sm:text-sm text-slate-800 font-medium">{hw.text}</p><p className="text-[10px] sm:text-sm text-green-600 font-medium mt-1">{t('res.answer')}: {hw.answer}</p></div></div></div>))}</div></Card>}

                      {result.test?.length > 0 && <Card icon="📊" title={`${t('res.test')} (${result.test.length} ${t('res.questions')})`}><div className="space-y-3 sm:space-y-4">{result.test.map(q=>(<div key={q.number} className="bg-slate-50 rounded-lg sm:rounded-xl p-3 sm:p-4"><p className="text-xs sm:text-sm text-slate-800 font-semibold mb-2">{q.number}. {q.question}</p><div className="space-y-1 ml-2 sm:ml-4">{q.options.map((opt,i)=>(<p key={i} className={`text-[10px] sm:text-sm ${opt.toLowerCase().startsWith(q.correct.toLowerCase())?'text-green-700 font-medium':'text-slate-600'}`}>{opt}{opt.toLowerCase().startsWith(q.correct.toLowerCase())&&' ✓'}</p>))}</div></div>))}</div></Card>}

                      {result.parentReport && <Card icon="👨‍👩‍👦" title={t('res.report')}><div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line bg-green-50 rounded-lg sm:rounded-xl p-4 sm:p-5 border border-green-100">{result.parentReport}</div></Card>}

                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2 sm:pt-4">
                        <button onClick={handleCopy} className="flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 bg-primary-600 text-white text-sm sm:text-base font-semibold rounded-xl hover:bg-primary-700 transition-all shadow-md cursor-pointer">{copied ? `✓ ${t('gen.btn_copied')}` : `📋 ${t('gen.btn_copy')}`}</button>
                        <button onClick={handleGenerate} className="flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 bg-white text-primary-700 text-sm sm:text-base font-semibold rounded-xl border-2 border-primary-200 hover:bg-primary-50 transition-all cursor-pointer">{t('gen.btn_regenerate')}</button>
                        <button onClick={handleNewLesson} className="flex-1 flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 bg-green-600 text-white text-sm sm:text-base font-semibold rounded-xl hover:bg-green-700 transition-all shadow-md cursor-pointer">{t('gen.btn_new')}</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}

function Card({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-md border border-slate-200 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4"><span className="text-base sm:text-xl">{icon}</span><h3 className="text-sm sm:text-lg font-bold text-primary-900">{title}</h3></div>
      {children}
    </div>
  );
}

function formatResultAsText(r: GeneratedLesson): string {
  let t = `ТЕМА: ${r.topic}\nКласс: ${r.grade} | Уровень: ${r.level} | ${r.duration} мин\n\n🎯 ЦЕЛЬ\n${r.goal}\n\n💡 ОБЪЯСНЕНИЕ\n${r.explanation}\n\n`;
  if (r.plan?.length) { t += `📋 ПЛАН\n`; r.plan.forEach(p => { t += `${p.time} — ${p.activity}\n`; }); t += '\n'; }
  if (r.tasks?.length) { t += `✏️ ЗАДАНИЯ\n`; r.tasks.forEach(x => { t += `${x.number}. ${x.text}\n   Ответ: ${x.answer}\n`; }); t += '\n'; }
  if (r.homework?.length) { t += `📝 ДОМАШКА\n`; r.homework.forEach(x => { t += `${x.number}. ${x.text}\n   Ответ: ${x.answer}\n`; }); t += '\n'; }
  if (r.test?.length) { t += `📊 ТЕСТ\n`; r.test.forEach(q => { t += `${q.number}. ${q.question}\n`; q.options.forEach(o => { t += `   ${o}\n`; }); t += `   Ответ: ${q.correct}\n\n`; }); }
  if (r.parentReport) t += `👨‍👩‍👦 ОТЧЁТ\n${r.parentReport}\n`;
  return t;
}
