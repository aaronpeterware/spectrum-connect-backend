import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase, Module } from '../lib/supabase';
import { Layers, FileText, Users, TrendingUp, Plus, ChevronRight } from 'lucide-react';

function Dashboard() {
  const [stats, setStats] = useState({
    totalModules: 0,
    totalLessons: 0,
    publishedModules: 0,
    publishedLessons: 0,
  });
  const [recentModules, setRecentModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      // Get module counts
      const { count: totalModules } = await supabase
        .from('modules')
        .select('*', { count: 'exact', head: true });

      const { count: publishedModules } = await supabase
        .from('modules')
        .select('*', { count: 'exact', head: true })
        .eq('is_published', true);

      // Get lesson counts
      const { count: totalLessons } = await supabase
        .from('lessons')
        .select('*', { count: 'exact', head: true });

      const { count: publishedLessons } = await supabase
        .from('lessons')
        .select('*', { count: 'exact', head: true })
        .eq('is_published', true);

      // Get recent modules
      const { data: modules } = await supabase
        .from('modules')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        totalModules: totalModules || 0,
        totalLessons: totalLessons || 0,
        publishedModules: publishedModules || 0,
        publishedLessons: publishedLessons || 0,
      });
      setRecentModules(modules || []);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Total Modules',
      value: stats.totalModules,
      icon: Layers,
      color: 'bg-primary',
    },
    {
      label: 'Total Lessons',
      value: stats.totalLessons,
      icon: FileText,
      color: 'bg-secondary',
    },
    {
      label: 'Published Modules',
      value: stats.publishedModules,
      icon: TrendingUp,
      color: 'bg-green-500',
    },
    {
      label: 'Published Lessons',
      value: stats.publishedLessons,
      icon: Users,
      color: 'bg-orange-500',
    },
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
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 mt-1">Manage your learning content</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/modules/new"
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
          >
            <Plus className="w-5 h-5" />
            New Module
          </Link>
          <Link
            to="/lessons/new"
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            <Plus className="w-5 h-5" />
            New Lesson
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-gray-800 rounded-xl p-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Modules */}
      <div className="bg-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Recent Modules</h2>
          <Link
            to="/modules"
            className="text-primary hover:text-primary/80 flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {recentModules.length === 0 ? (
          <div className="text-center py-8">
            <Layers className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No modules yet</p>
            <Link
              to="/modules/new"
              className="text-primary hover:text-primary/80 mt-2 inline-block"
            >
              Create your first module
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentModules.map((module) => (
              <Link
                key={module.id}
                to={`/modules/${module.id}`}
                className="flex items-center justify-between p-4 bg-gray-900 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: module.color || '#6366F1' }}
                  >
                    <Layers className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{module.title}</h3>
                    <p className="text-gray-400 text-sm">{module.week_range}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      module.is_published
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {module.is_published ? 'Published' : 'Draft'}
                  </span>
                  <ChevronRight className="w-5 h-5 text-gray-500" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6">
          <h3 className="text-white font-bold text-lg mb-2">Upload New Course</h3>
          <p className="text-white/80 text-sm mb-4">
            Add a new course with modules and lessons for your users.
          </p>
          <Link
            to="/modules/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Module
          </Link>
        </div>

        <div className="bg-gray-800 rounded-xl p-6">
          <h3 className="text-white font-bold text-lg mb-2">Schedule Content</h3>
          <p className="text-gray-400 text-sm mb-4">
            Set release dates to drip content over time.
          </p>
          <Link
            to="/modules"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Manage Schedule
          </Link>
        </div>

        <div className="bg-gray-800 rounded-xl p-6">
          <h3 className="text-white font-bold text-lg mb-2">View Analytics</h3>
          <p className="text-gray-400 text-sm mb-4">
            Track user progress and engagement metrics.
          </p>
          <button
            disabled
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-500 rounded-lg cursor-not-allowed"
          >
            Coming Soon
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
