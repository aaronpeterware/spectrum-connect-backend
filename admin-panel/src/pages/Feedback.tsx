import { useState, useEffect } from 'react';
import { supabase, Feedback as FeedbackType } from '../lib/supabase';
import {
  MessageSquare,
  Star,
  Bug,
  Sparkles,
  Heart,
  AlertCircle,
  Check,
  RefreshCw,
  Filter,
  Clock,
  User,
  Smartphone,
} from 'lucide-react';

const CATEGORY_CONFIG = {
  general: { label: 'General', icon: MessageSquare, color: '#7C3AED', bgColor: '#7C3AED20' },
  feature: { label: 'Feature Request', icon: Sparkles, color: '#10B981', bgColor: '#10B98120' },
  bug: { label: 'Bug Report', icon: Bug, color: '#EF4444', bgColor: '#EF444420' },
  praise: { label: 'Praise', icon: Heart, color: '#EC4899', bgColor: '#EC489920' },
  complaint: { label: 'Complaint', icon: AlertCircle, color: '#F59E0B', bgColor: '#F59E0B20' },
};

const Feedback = () => {
  const [feedback, setFeedback] = useState<FeedbackType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackType | null>(null);

  // Fetch feedback
  const fetchFeedback = async () => {
    setIsLoading(true);
    try {
      let query = supabase
        .from('feedback')
        .select('*')
        .order('created_at', { ascending: false });

      if (selectedCategory !== 'all') {
        query = query.eq('category', selectedCategory);
      }

      if (showUnreadOnly) {
        query = query.eq('is_read', false);
      }

      const { data, error } = await query;

      if (error) throw error;
      setFeedback(data || []);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mark as read
  const markAsRead = async (id: string) => {
    try {
      await supabase.from('feedback').update({ is_read: true }).eq('id', id);
      setFeedback((prev) =>
        prev.map((f) => (f.id === id ? { ...f, is_read: true } : f))
      );
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  // Real-time subscription
  useEffect(() => {
    fetchFeedback();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('feedback-changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'feedback' },
        (payload) => {
          console.log('New feedback received:', payload.new);
          setFeedback((prev) => [payload.new as FeedbackType, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedCategory, showUnreadOnly]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const unreadCount = feedback.filter((f) => !f.is_read).length;

  const stats = {
    total: feedback.length,
    unread: unreadCount,
    bugs: feedback.filter((f) => f.category === 'bug').length,
    features: feedback.filter((f) => f.category === 'feature').length,
    avgRating:
      feedback.filter((f) => f.rating).reduce((acc, f) => acc + (f.rating || 0), 0) /
        (feedback.filter((f) => f.rating).length || 1) || 0,
  };

  return (
    <div className="p-8 bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">User Feedback</h1>
          <p className="text-gray-400 mt-1">
            Real-time feedback from app users
            {unreadCount > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full">
                {unreadCount} unread
              </span>
            )}
          </p>
        </div>
        <button
          onClick={fetchFeedback}
          className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition-colors"
          disabled={isLoading}
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.total}</p>
              <p className="text-gray-400 text-sm">Total Feedback</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.unread}</p>
              <p className="text-gray-400 text-sm">Unread</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
              <Bug className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.bugs}</p>
              <p className="text-gray-400 text-sm">Bug Reports</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.features}</p>
              <p className="text-gray-400 text-sm">Feature Requests</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.avgRating.toFixed(1)}</p>
              <p className="text-gray-400 text-sm">Avg Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-gray-400 text-sm">Filter:</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-primary text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            All
          </button>
          {Object.entries(CATEGORY_CONFIG).map(([key, config]) => {
            const Icon = config.icon;
            return (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === key
                    ? 'text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white'
                }`}
                style={
                  selectedCategory === key
                    ? { backgroundColor: config.color }
                    : {}
                }
              >
                <Icon className="w-4 h-4" />
                {config.label}
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-2 ml-auto cursor-pointer">
          <input
            type="checkbox"
            checked={showUnreadOnly}
            onChange={(e) => setShowUnreadOnly(e.target.checked)}
            className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-primary focus:ring-primary"
          />
          <span className="text-gray-400 text-sm">Show unread only</span>
        </label>
      </div>

      {/* Feedback List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* List */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-white font-semibold">Feedback List</h3>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {isLoading ? (
              <div className="p-8 text-center text-gray-400">Loading...</div>
            ) : feedback.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                No feedback found
              </div>
            ) : (
              feedback.map((item) => {
                const config = CATEGORY_CONFIG[item.category];
                const Icon = config?.icon || MessageSquare;

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setSelectedFeedback(item);
                      if (!item.is_read) markAsRead(item.id);
                    }}
                    className={`p-4 border-b border-gray-700 cursor-pointer transition-colors hover:bg-gray-700/50 ${
                      selectedFeedback?.id === item.id ? 'bg-gray-700/50' : ''
                    } ${!item.is_read ? 'bg-primary/5' : ''}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: config?.bgColor }}
                      >
                        <Icon className="w-5 h-5" style={{ color: config?.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white font-medium truncate">
                            {item.user_name}
                          </span>
                          {!item.is_read && (
                            <span className="w-2 h-2 bg-primary rounded-full" />
                          )}
                        </div>
                        <p className="text-gray-400 text-sm truncate">{item.message}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span
                            className="text-xs px-2 py-0.5 rounded"
                            style={{
                              backgroundColor: config?.bgColor,
                              color: config?.color,
                            }}
                          >
                            {config?.label}
                          </span>
                          {item.rating && (
                            <span className="text-yellow-400 text-xs">
                              {'⭐'.repeat(item.rating)}
                            </span>
                          )}
                          <span className="text-gray-500 text-xs flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatDate(item.created_at)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Detail View */}
        <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
          <div className="p-4 border-b border-gray-700">
            <h3 className="text-white font-semibold">Feedback Details</h3>
          </div>
          {selectedFeedback ? (
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                {(() => {
                  const config = CATEGORY_CONFIG[selectedFeedback.category];
                  const Icon = config?.icon || MessageSquare;
                  return (
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: config?.bgColor }}
                    >
                      <Icon className="w-6 h-6" style={{ color: config?.color }} />
                    </div>
                  );
                })()}
                <div>
                  <span
                    className="text-sm px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: CATEGORY_CONFIG[selectedFeedback.category]?.bgColor,
                      color: CATEGORY_CONFIG[selectedFeedback.category]?.color,
                    }}
                  >
                    {CATEGORY_CONFIG[selectedFeedback.category]?.label}
                  </span>
                  {selectedFeedback.is_read && (
                    <span className="ml-2 text-green-400 text-sm flex items-center gap-1 inline-flex">
                      <Check className="w-4 h-4" /> Read
                    </span>
                  )}
                </div>
              </div>

              {/* User Info */}
              <div className="bg-gray-700/50 rounded-lg p-4 mb-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Name</p>
                      <p className="text-white text-sm">{selectedFeedback.user_name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Email</p>
                      <p className="text-white text-sm">{selectedFeedback.user_email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Device</p>
                      <p className="text-white text-sm">{selectedFeedback.device_info || 'Unknown'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Submitted</p>
                      <p className="text-white text-sm">{formatDate(selectedFeedback.created_at)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rating */}
              {selectedFeedback.rating && (
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-2">Rating</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        className={`text-2xl ${
                          star <= selectedFeedback.rating! ? 'text-yellow-400' : 'text-gray-600'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Message */}
              <div>
                <p className="text-gray-400 text-sm mb-2">Message</p>
                <div className="bg-gray-700/30 rounded-lg p-4">
                  <p className="text-white whitespace-pre-wrap">{selectedFeedback.message}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3">
                {!selectedFeedback.is_read && (
                  <button
                    onClick={() => markAsRead(selectedFeedback.id)}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    Mark as Read
                  </button>
                )}
                <a
                  href={`mailto:${selectedFeedback.user_email}?subject=Re: Your Haven Feedback`}
                  className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Reply via Email
                </a>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-gray-400">
              Select a feedback item to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
