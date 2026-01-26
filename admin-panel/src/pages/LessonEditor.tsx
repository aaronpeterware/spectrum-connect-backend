import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link, useSearchParams } from 'react-router-dom';
import { supabase, Module, LessonContent, Scenario, QuizQuestion } from '../lib/supabase';
import { ArrowLeft, Save, Plus, Trash2, HelpCircle, MessageSquare, Lightbulb, AlertCircle } from 'lucide-react';

function LessonEditor() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isNew = !id;
  const preselectedModule = searchParams.get('module');

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [modules, setModules] = useState<Module[]>([]);
  const [activeSection, setActiveSection] = useState<string>('details');

  // Form state
  const [formData, setFormData] = useState({
    module_id: preselectedModule || '',
    title: '',
    description: '',
    duration: '10 min',
    xp_reward: 50,
    skill_category: '',
    is_published: false,
    is_premium: false,
  });

  const [content, setContent] = useState<Partial<LessonContent>>({
    intro: '',
    key_points: [''],
    tips: [''],
    common_mistakes: [''],
    video_url: '',
    audio_url: '',
  });

  const [_scenarios, _setScenarios] = useState<Partial<Scenario>[]>([]);
  const [quizQuestions, setQuizQuestions] = useState<Partial<QuizQuestion>[]>([]);
  const [practicePrompts, setPracticePrompts] = useState<string[]>(['']);

  useEffect(() => {
    loadModules();
    if (id) {
      loadLesson();
    }
  }, [id]);

  const loadModules = async () => {
    const { data } = await supabase.from('modules').select('*').order('order_index');
    setModules(data || []);
  };

  const loadLesson = async () => {
    try {
      // Load lesson
      const { data: lessonData } = await supabase
        .from('lessons')
        .select('*')
        .eq('id', id)
        .single();

      if (lessonData) {
        setFormData({
          module_id: lessonData.module_id,
          title: lessonData.title,
          description: lessonData.description || '',
          duration: lessonData.duration || '10 min',
          xp_reward: lessonData.xp_reward || 50,
          skill_category: lessonData.skill_category || '',
          is_published: lessonData.is_published,
          is_premium: lessonData.is_premium,
        });
      }

      // Load content
      const { data: contentData } = await supabase
        .from('lesson_content')
        .select('*')
        .eq('lesson_id', id)
        .single();

      if (contentData) {
        setContent({
          intro: contentData.intro || '',
          key_points: contentData.key_points?.length ? contentData.key_points : [''],
          tips: contentData.tips?.length ? contentData.tips : [''],
          common_mistakes: contentData.common_mistakes?.length ? contentData.common_mistakes : [''],
          video_url: contentData.video_url || '',
          audio_url: contentData.audio_url || '',
        });
      }

      // Load scenarios
      const { data: scenariosData } = await supabase
        .from('scenarios')
        .select('*, key_moments(*)')
        .eq('lesson_id', id)
        .order('order_index');

      if (scenariosData?.length) {
        _setScenarios(scenariosData);
      }

      // Load quiz questions
      const { data: quizData } = await supabase
        .from('quiz_questions')
        .select('*')
        .eq('lesson_id', id)
        .eq('question_type', 'lesson')
        .order('order_index');

      if (quizData?.length) {
        setQuizQuestions(quizData);
      }

      // Load practice prompts
      const { data: promptsData } = await supabase
        .from('practice_prompts')
        .select('*')
        .eq('lesson_id', id)
        .order('order_index');

      if (promptsData?.length) {
        setPracticePrompts(promptsData.map(p => p.prompt_text));
      }
    } catch (error) {
      console.error('Error loading lesson:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!formData.title || !formData.module_id) {
      alert('Please fill in title and select a module');
      return;
    }

    setSaving(true);
    try {
      let lessonId = id;

      // Save/create lesson
      if (isNew) {
        const { data: maxOrder } = await supabase
          .from('lessons')
          .select('order_index')
          .eq('module_id', formData.module_id)
          .order('order_index', { ascending: false })
          .limit(1)
          .single();

        const { data, error } = await supabase
          .from('lessons')
          .insert({
            ...formData,
            order_index: (maxOrder?.order_index || 0) + 1,
          })
          .select('id')
          .single();

        if (error) throw error;
        lessonId = data.id;
      } else {
        const { error } = await supabase
          .from('lessons')
          .update(formData)
          .eq('id', id);

        if (error) throw error;
      }

      // Save content
      const contentData = {
        lesson_id: lessonId,
        intro: content.intro,
        key_points: content.key_points?.filter(p => p.trim()),
        tips: content.tips?.filter(t => t.trim()),
        common_mistakes: content.common_mistakes?.filter(m => m.trim()),
        video_url: content.video_url || null,
        audio_url: content.audio_url || null,
      };

      await supabase
        .from('lesson_content')
        .upsert(contentData, { onConflict: 'lesson_id' });

      // Save quiz questions
      if (quizQuestions.length > 0) {
        // Delete existing
        await supabase.from('quiz_questions').delete().eq('lesson_id', lessonId);

        // Insert new
        const questionsToInsert = quizQuestions
          .filter(q => q.question?.trim())
          .map((q, index) => ({
            lesson_id: lessonId,
            question: q.question,
            audio_context: q.audio_context || null,
            options: q.options || ['', '', '', ''],
            correct_index: q.correct_index || 0,
            explanation: q.explanation || '',
            points: q.points || 10,
            question_type: 'lesson',
            order_index: index,
          }));

        if (questionsToInsert.length > 0) {
          await supabase.from('quiz_questions').insert(questionsToInsert);
        }
      }

      // Save practice prompts
      await supabase.from('practice_prompts').delete().eq('lesson_id', lessonId);
      const promptsToInsert = practicePrompts
        .filter(p => p.trim())
        .map((p, index) => ({
          lesson_id: lessonId,
          prompt_text: p,
          order_index: index,
        }));

      if (promptsToInsert.length > 0) {
        await supabase.from('practice_prompts').insert(promptsToInsert);
      }

      if (isNew) {
        navigate(`/lessons/${lessonId}`);
      }

      alert('Lesson saved successfully!');
    } catch (error) {
      console.error('Error saving lesson:', error);
      alert('Failed to save lesson');
    } finally {
      setSaving(false);
    }
  };

  // Array field helpers
  const addArrayItem = (field: 'key_points' | 'tips' | 'common_mistakes') => {
    setContent({ ...content, [field]: [...(content[field] || []), ''] });
  };

  const updateArrayItem = (field: 'key_points' | 'tips' | 'common_mistakes', index: number, value: string) => {
    const arr = [...(content[field] || [])];
    arr[index] = value;
    setContent({ ...content, [field]: arr });
  };

  const removeArrayItem = (field: 'key_points' | 'tips' | 'common_mistakes', index: number) => {
    const arr = [...(content[field] || [])];
    arr.splice(index, 1);
    setContent({ ...content, [field]: arr.length ? arr : [''] });
  };

  // Quiz helpers
  const addQuizQuestion = () => {
    setQuizQuestions([
      ...quizQuestions,
      { question: '', options: ['', '', '', ''], correct_index: 0, explanation: '', points: 10 },
    ]);
  };

  const updateQuizQuestion = (index: number, updates: Partial<QuizQuestion>) => {
    const questions = [...quizQuestions];
    questions[index] = { ...questions[index], ...updates };
    setQuizQuestions(questions);
  };

  const removeQuizQuestion = (index: number) => {
    const questions = [...quizQuestions];
    questions.splice(index, 1);
    setQuizQuestions(questions);
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  const sections = [
    { id: 'details', label: 'Details', icon: '1' },
    { id: 'content', label: 'Content', icon: '2' },
    { id: 'quiz', label: 'Quiz', icon: '3' },
    { id: 'prompts', label: 'Practice', icon: '4' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            to="/lessons"
            className="p-2 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">
              {isNew ? 'New Lesson' : 'Edit Lesson'}
            </h1>
            <p className="text-gray-400 mt-1">
              {isNew ? 'Create a new lesson' : formData.title}
            </p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          {saving ? 'Saving...' : 'Save Lesson'}
        </button>
      </div>

      {/* Section Navigation */}
      <div className="flex gap-2 mb-8">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeSection === section.id
                ? 'bg-primary text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm">
              {section.icon}
            </span>
            {section.label}
          </button>
        ))}
      </div>

      {/* Details Section */}
      {activeSection === 'details' && (
        <div className="bg-gray-800 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white mb-4">Lesson Details</h2>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Module *</label>
            <select
              value={formData.module_id}
              onChange={(e) => setFormData({ ...formData, module_id: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
            >
              <option value="">Select a module</option>
              {modules.map((module) => (
                <option key={module.id} value={module.id}>
                  {module.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
              placeholder="e.g., How to Start a Conversation"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary h-24 resize-none"
              placeholder="Brief description..."
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">Duration</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                placeholder="e.g., 10 min"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">XP Reward</label>
              <input
                type="number"
                value={formData.xp_reward}
                onChange={(e) => setFormData({ ...formData, xp_reward: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-2">Skill Category</label>
              <input
                type="text"
                value={formData.skill_category}
                onChange={(e) => setFormData({ ...formData, skill_category: e.target.value })}
                className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                placeholder="e.g., Conversation Starters"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                className="w-5 h-5 rounded bg-gray-900 border-gray-700 text-primary focus:ring-primary"
              />
              <span className="text-gray-300">Published</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_premium}
                onChange={(e) => setFormData({ ...formData, is_premium: e.target.checked })}
                className="w-5 h-5 rounded bg-gray-900 border-gray-700 text-primary focus:ring-primary"
              />
              <span className="text-gray-300">Premium Only</span>
            </label>
          </div>
        </div>
      )}

      {/* Content Section */}
      {activeSection === 'content' && (
        <div className="space-y-6">
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              Introduction
            </h2>
            <textarea
              value={content.intro}
              onChange={(e) => setContent({ ...content, intro: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary h-32 resize-none"
              placeholder="Opening paragraph introducing the lesson topic..."
            />
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">Key Points</h2>
              <button
                onClick={() => addArrayItem('key_points')}
                className="flex items-center gap-1 px-3 py-1 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 text-sm"
              >
                <Plus className="w-4 h-4" /> Add Point
              </button>
            </div>
            <div className="space-y-2">
              {(content.key_points || ['']).map((point, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={point}
                    onChange={(e) => updateArrayItem('key_points', index, e.target.value)}
                    className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                    placeholder={`Key point ${index + 1}...`}
                  />
                  <button
                    onClick={() => removeArrayItem('key_points', index)}
                    className="p-2 text-gray-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-green-400" />
                Pro Tips
              </h2>
              <button
                onClick={() => addArrayItem('tips')}
                className="flex items-center gap-1 px-3 py-1 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 text-sm"
              >
                <Plus className="w-4 h-4" /> Add Tip
              </button>
            </div>
            <div className="space-y-2">
              {(content.tips || ['']).map((tip, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={tip}
                    onChange={(e) => updateArrayItem('tips', index, e.target.value)}
                    className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                    placeholder={`Tip ${index + 1}...`}
                  />
                  <button
                    onClick={() => removeArrayItem('tips', index)}
                    className="p-2 text-gray-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-400" />
                Common Mistakes
              </h2>
              <button
                onClick={() => addArrayItem('common_mistakes')}
                className="flex items-center gap-1 px-3 py-1 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 text-sm"
              >
                <Plus className="w-4 h-4" /> Add Mistake
              </button>
            </div>
            <div className="space-y-2">
              {(content.common_mistakes || ['']).map((mistake, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={mistake}
                    onChange={(e) => updateArrayItem('common_mistakes', index, e.target.value)}
                    className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                    placeholder={`Mistake ${index + 1}...`}
                  />
                  <button
                    onClick={() => removeArrayItem('common_mistakes', index)}
                    className="p-2 text-gray-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">Media (Optional)</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Video URL</label>
                <input
                  type="text"
                  value={content.video_url || ''}
                  onChange={(e) => setContent({ ...content, video_url: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-2">Audio URL</label>
                <input
                  type="text"
                  value={content.audio_url || ''}
                  onChange={(e) => setContent({ ...content, audio_url: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                  placeholder="https://..."
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Section */}
      {activeSection === 'quiz' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-primary" />
              Quiz Questions
            </h2>
            <button
              onClick={addQuizQuestion}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80"
            >
              <Plus className="w-5 h-5" /> Add Question
            </button>
          </div>

          {quizQuestions.length === 0 ? (
            <div className="bg-gray-800 rounded-xl p-12 text-center">
              <HelpCircle className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 mb-4">No quiz questions yet</p>
              <button
                onClick={addQuizQuestion}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80"
              >
                <Plus className="w-4 h-4" /> Add First Question
              </button>
            </div>
          ) : (
            quizQuestions.map((question, qIndex) => (
              <div key={qIndex} className="bg-gray-800 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">Question {qIndex + 1}</h3>
                  <button
                    onClick={() => removeQuizQuestion(qIndex)}
                    className="p-2 text-gray-400 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Question</label>
                    <textarea
                      value={question.question || ''}
                      onChange={(e) => updateQuizQuestion(qIndex, { question: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary h-20 resize-none"
                      placeholder="Enter the question..."
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Audio Context (optional)</label>
                    <input
                      type="text"
                      value={question.audio_context || ''}
                      onChange={(e) => updateQuizQuestion(qIndex, { audio_context: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                      placeholder="Context from audio/scenario..."
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Options</label>
                    <div className="space-y-2">
                      {(question.options || ['', '', '', '']).map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`correct-${qIndex}`}
                            checked={question.correct_index === oIndex}
                            onChange={() => updateQuizQuestion(qIndex, { correct_index: oIndex })}
                            className="w-4 h-4 text-primary bg-gray-900 border-gray-700 focus:ring-primary"
                          />
                          <span className="w-8 h-8 bg-gray-700 rounded flex items-center justify-center text-gray-400 text-sm">
                            {String.fromCharCode(65 + oIndex)}
                          </span>
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => {
                              const newOptions = [...(question.options || ['', '', '', ''])];
                              newOptions[oIndex] = e.target.value;
                              updateQuizQuestion(qIndex, { options: newOptions });
                            }}
                            className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                            placeholder={`Option ${String.fromCharCode(65 + oIndex)}...`}
                          />
                        </div>
                      ))}
                    </div>
                    <p className="text-gray-500 text-sm mt-2">Select the correct answer</p>
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Explanation</label>
                    <textarea
                      value={question.explanation || ''}
                      onChange={(e) => updateQuizQuestion(qIndex, { explanation: e.target.value })}
                      className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary h-20 resize-none"
                      placeholder="Explain why this is the correct answer..."
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 text-sm mb-2">Points</label>
                    <input
                      type="number"
                      value={question.points || 10}
                      onChange={(e) => updateQuizQuestion(qIndex, { points: parseInt(e.target.value) || 10 })}
                      className="w-24 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Practice Prompts Section */}
      {activeSection === 'prompts' && (
        <div className="bg-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-white">Practice Prompts</h2>
            <button
              onClick={() => setPracticePrompts([...practicePrompts, ''])}
              className="flex items-center gap-1 px-3 py-1 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 text-sm"
            >
              <Plus className="w-4 h-4" /> Add Prompt
            </button>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Give users scenarios to practice what they've learned.
          </p>
          <div className="space-y-2">
            {practicePrompts.map((prompt, index) => (
              <div key={index} className="flex gap-2">
                <textarea
                  value={prompt}
                  onChange={(e) => {
                    const newPrompts = [...practicePrompts];
                    newPrompts[index] = e.target.value;
                    setPracticePrompts(newPrompts);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary resize-none h-20"
                  placeholder={`Practice scenario ${index + 1}...`}
                />
                <button
                  onClick={() => {
                    const newPrompts = [...practicePrompts];
                    newPrompts.splice(index, 1);
                    setPracticePrompts(newPrompts.length ? newPrompts : ['']);
                  }}
                  className="p-2 text-gray-400 hover:text-red-400 self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default LessonEditor;
