import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase, Lesson } from '../lib/supabase';
import { ArrowLeft, Save, Plus, Layers, FileText, Trash2, ChevronRight, Eye, EyeOff } from 'lucide-react';

function ModuleEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [lessons, setLessons] = useState<Lesson[]>([]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: 'book',
    color: '#6366F1',
    week_range: '',
    is_published: false,
    release_date: '',
  });

  useEffect(() => {
    if (id) {
      loadModule();
      loadLessons();
    }
  }, [id]);

  const loadModule = async () => {
    try {
      const { data, error } = await supabase
        .from('modules')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      if (data) {
        setFormData({
          title: data.title,
          description: data.description || '',
          icon: data.icon || 'book',
          color: data.color || '#6366F1',
          week_range: data.week_range || '',
          is_published: data.is_published,
          release_date: data.release_date?.split('T')[0] || '',
        });
      }
    } catch (error) {
      console.error('Error loading module:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadLessons = async () => {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('module_id', id)
        .order('order_index');

      if (error) throw error;
      setLessons(data || []);
    } catch (error) {
      console.error('Error loading lessons:', error);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const moduleData = {
        title: formData.title,
        description: formData.description,
        icon: formData.icon,
        color: formData.color,
        week_range: formData.week_range,
        is_published: formData.is_published,
        release_date: formData.release_date || null,
      };

      if (isNew) {
        // Get max order_index
        const { data: maxOrder } = await supabase
          .from('modules')
          .select('order_index')
          .order('order_index', { ascending: false })
          .limit(1)
          .single();

        const { data, error } = await supabase
          .from('modules')
          .insert({
            ...moduleData,
            order_index: (maxOrder?.order_index || 0) + 1,
          })
          .select('id')
          .single();

        if (error) throw error;
        navigate(`/modules/${data.id}`);
      } else {
        const { error } = await supabase
          .from('modules')
          .update(moduleData)
          .eq('id', id);

        if (error) throw error;
      }
    } catch (error) {
      console.error('Error saving module:', error);
      alert('Failed to save module');
    } finally {
      setSaving(false);
    }
  };

  const deleteLesson = async (lessonId: string) => {
    if (!confirm('Are you sure you want to delete this lesson?')) return;

    try {
      const { error } = await supabase
        .from('lessons')
        .delete()
        .eq('id', lessonId);

      if (error) throw error;
      loadLessons();
    } catch (error) {
      console.error('Error deleting lesson:', error);
    }
  };

  const toggleLessonPublish = async (lesson: Lesson) => {
    try {
      const { error } = await supabase
        .from('lessons')
        .update({ is_published: !lesson.is_published })
        .eq('id', lesson.id);

      if (error) throw error;
      loadLessons();
    } catch (error) {
      console.error('Error toggling lesson publish:', error);
    }
  };

  const iconOptions = [
    'book', 'chatbubbles', 'heart', 'eye', 'people', 'star', 'trophy', 'bulb',
    'cafe', 'calendar', 'checkmark', 'compass', 'flag', 'hammer', 'layers',
  ];

  const colorOptions = [
    '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6',
    '#EF4444', '#14B8A6', '#F97316', '#8B5CF6',
  ];

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            to="/modules"
            className="p-2 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">
              {isNew ? 'New Module' : 'Edit Module'}
            </h1>
            <p className="text-gray-400 mt-1">
              {isNew ? 'Create a new learning module' : 'Update module details'}
            </p>
          </div>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || !formData.title}
          className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-5 h-5" />
          {saving ? 'Saving...' : 'Save Module'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">Module Details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                  placeholder="e.g., Conversation Fundamentals"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary h-24 resize-none"
                  placeholder="Brief description of what this module covers..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Week Range</label>
                  <input
                    type="text"
                    value={formData.week_range}
                    onChange={(e) => setFormData({ ...formData, week_range: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                    placeholder="e.g., Week 1-2"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Release Date</label>
                  <input
                    type="date"
                    value={formData.release_date}
                    onChange={(e) => setFormData({ ...formData, release_date: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setFormData({ ...formData, icon })}
                      className={`px-3 py-2 rounded-lg text-sm ${
                        formData.icon === icon
                          ? 'bg-primary text-white'
                          : 'bg-gray-900 text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Color</label>
                <div className="flex gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-10 h-10 rounded-lg border-2 ${
                        formData.color === color ? 'border-white' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_published}
                    onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                    className="w-5 h-5 rounded bg-gray-900 border-gray-700 text-primary focus:ring-primary"
                  />
                  <span className="text-gray-300">Published</span>
                </label>
              </div>
            </div>
          </div>

          {/* Lessons Section (only show for existing modules) */}
          {!isNew && (
            <div className="bg-gray-800 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white">Lessons</h2>
                <Link
                  to={`/lessons/new?module=${id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Lesson
                </Link>
              </div>

              {lessons.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">No lessons yet</p>
                  <Link
                    to={`/lessons/new?module=${id}`}
                    className="text-primary hover:text-primary/80 mt-2 inline-block"
                  >
                    Create your first lesson
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between p-4 bg-gray-900 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-white font-medium">{lesson.title}</h3>
                          <p className="text-gray-400 text-sm">{lesson.duration} • {lesson.xp_reward} XP</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleLessonPublish(lesson)}
                          className={`p-2 rounded-lg transition-colors ${
                            lesson.is_published
                              ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                              : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                          }`}
                        >
                          {lesson.is_published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                        <Link
                          to={`/lessons/${lesson.id}`}
                          className="p-2 bg-gray-700 text-gray-400 rounded-lg hover:bg-gray-600 hover:text-white transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => deleteLesson(lesson.id)}
                          className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800 rounded-xl p-6 sticky top-8">
            <h2 className="text-lg font-bold text-white mb-4">Preview</h2>
            <div className="bg-gray-900 rounded-xl overflow-hidden">
              <div
                className="p-4"
                style={{ background: `linear-gradient(135deg, ${formData.color}, ${formData.color}CC)` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Layers className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">{formData.week_range || 'Week X-X'}</p>
                    <h3 className="text-white font-bold">{formData.title || 'Module Title'}</h3>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-400 text-sm">
                  {formData.description || 'Module description will appear here...'}
                </p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-gray-500">{lessons.length} lessons</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      formData.is_published
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {formData.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModuleEditor;
