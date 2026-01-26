import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  Filter,
  Download,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  MoreVertical,
  Calendar,
  Clock,
} from 'lucide-react';
import { fetchAnalyticsData, type AnalyticsData, type UserActivity } from '../lib/mixpanel';

// Stat Card Component
interface StatCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  positive?: boolean;
}

const StatCard = ({ title, value, change, changeLabel, positive = true }: StatCardProps) => (
  <div className="bg-white dark:bg-[#101922] border border-slate-200 dark:border-[#3b4754] rounded-xl p-6 shadow-sm">
    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
    <div className="flex items-end justify-between mt-2">
      <p className="text-slate-900 dark:text-white text-3xl font-bold">{value}</p>
      <span className={`text-sm font-bold px-2 py-1 rounded flex items-center gap-1 ${
        positive
          ? 'bg-emerald-500/10 text-emerald-500'
          : 'bg-rose-500/10 text-rose-500'
      }`}>
        {positive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
        {change >= 0 ? '+' : ''}{changeLabel}
      </span>
    </div>
  </div>
);

// Conversion Funnel Component
interface FunnelProps {
  data: { step: string; users: number; rate: number }[];
}

const ConversionFunnel = ({ data }: FunnelProps) => {
  const widths = ['100%', '80%', '66%'];

  return (
    <div className="bg-white dark:bg-[#101922] border border-slate-200 dark:border-[#3b4754] rounded-xl p-8 mb-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Filter className="w-5 h-5 text-blue-500" />
          Conversion Funnel Journey
        </h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-500/40 rounded-full" />
            <span className="text-xs text-slate-400 font-medium">Drop-off</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-500 rounded-full" />
            <span className="text-xs text-slate-400 font-medium">Completion</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 relative">
        {data.map((stage, index) => {
          const conversionRate = index > 0
            ? ((stage.users / data[index - 1].users) * 100).toFixed(1)
            : null;
          const opacity = 0.2 + (index * 0.4);

          return (
            <div key={stage.step} className="relative">
              <div
                className="flex items-center justify-center mx-auto"
                style={{ width: widths[index] || '50%' }}
              >
                <div
                  className="w-full rounded-lg h-24 flex items-center px-6 border border-slate-200 dark:border-transparent relative overflow-hidden"
                  style={{
                    backgroundColor: `rgba(19, 127, 236, ${opacity})`,
                  }}
                >
                  <div className="flex flex-col relative z-10">
                    <span className="text-xs font-bold text-white uppercase">
                      Step {index + 1}: {stage.step}
                    </span>
                    <span className="text-2xl font-bold text-white">
                      {stage.users.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
              {conversionRate && (
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-slate-100 dark:bg-[#283039] text-xs font-bold px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 z-10 text-slate-500">
                  {conversionRate}% Conversion
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// User Activity Table Component
interface UserTableProps {
  users: UserActivity[];
  totalUsers: number;
}

const UserActivityTable = ({ users, totalUsers }: UserTableProps) => {
  const getStatusStyle = (status: string, trialDays?: number) => {
    if (status === 'paid') {
      return { bg: 'bg-blue-500/20', text: 'text-blue-500', label: 'PAID' };
    }
    if (status === 'trial') {
      return { bg: 'bg-amber-500/20', text: 'text-amber-500', label: `TRIAL (D-${trialDays || 0})` };
    }
    return { bg: 'bg-slate-500/20', text: 'text-slate-500', label: 'FREE' };
  };

  return (
    <div className="bg-white dark:bg-[#101922] border border-slate-200 dark:border-[#3b4754] rounded-xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-200 dark:border-[#3b4754] flex justify-between items-center bg-slate-50 dark:bg-[#161b22]">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity Details</h3>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-[#283039] transition-colors text-slate-700 dark:text-slate-300">
            Filter
          </button>
          <button className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium hover:bg-slate-100 dark:hover:bg-[#283039] transition-colors text-slate-700 dark:text-slate-300">
            Sort: Newest
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-[#161b22] border-b border-slate-200 dark:border-[#3b4754]">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">User</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Course Progress</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Community Posts</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">LTV</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-[#3b4754]">
            {users.map((user) => {
              const status = getStatusStyle(user.status, user.trialDaysLeft);
              const progressColor = user.courseProgress === 100 ? 'bg-emerald-500' : 'bg-blue-500';

              return (
                <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-[#1a222c] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold"
                      >
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 ${status.bg} ${status.text} text-xs font-bold rounded-full`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full max-w-[120px]">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">{user.courseProgress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className={`${progressColor} h-full rounded-full`}
                          style={{ width: `${user.courseProgress}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{user.posts} Posts</td>
                  <td className="px-6 py-4 font-mono text-sm text-slate-900 dark:text-white">${user.ltv.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-blue-500">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-slate-200 dark:border-[#3b4754] flex items-center justify-between">
        <p className="text-sm text-slate-500">Showing 1 to {users.length} of {totalUsers.toLocaleString()} converted users</p>
        <div className="flex gap-2">
          <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded text-sm hover:bg-slate-100 dark:hover:bg-[#283039] text-slate-700 dark:text-slate-300">
            Prev
          </button>
          <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
          <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded text-sm hover:bg-slate-100 dark:hover:bg-[#283039] text-slate-700 dark:text-slate-300">
            2
          </button>
          <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded text-sm hover:bg-slate-100 dark:hover:bg-[#283039] text-slate-700 dark:text-slate-300">
            3
          </button>
          <button className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded text-sm hover:bg-slate-100 dark:hover:bg-[#283039] text-slate-700 dark:text-slate-300">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

// Sidebar Filters Component
interface SidebarProps {
  timeRange: string;
  setTimeRange: (range: string) => void;
  onExport: () => void;
}

const Sidebar = ({ timeRange, setTimeRange, onExport }: SidebarProps) => (
  <aside className="w-64 border-r border-slate-200 dark:border-[#283039] bg-white dark:bg-[#101922] p-6 overflow-y-auto shrink-0">
    <div className="flex flex-col gap-6">
      {/* Timeframe */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Timeframe</h3>
        <div className="flex flex-col gap-2">
          {[
            { value: 'today', label: 'Today', icon: Clock },
            { value: '30d', label: 'Last 30 Days', icon: Calendar },
            { value: '90d', label: 'Last 90 Days', icon: Calendar },
          ].map((option) => {
            const Icon = option.icon;
            const isActive = timeRange === option.value;
            return (
              <button
                key={option.value}
                onClick={() => setTimeRange(option.value)}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg font-medium text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-500'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#283039]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Metric Layers */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Metric Layer</h3>
        <div className="flex flex-col gap-3">
          {['Course Progress', 'Active Trials', 'Churn Risk'].map((metric, index) => (
            <label key={metric} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-slate-600 dark:text-slate-300">{metric}</span>
              <input
                type="checkbox"
                defaultChecked={index < 2}
                className="rounded text-blue-500 bg-slate-100 dark:bg-[#283039] border-none focus:ring-blue-500"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Export Button */}
      <div className="mt-auto">
        <button
          onClick={onExport}
          className="w-full py-2 bg-blue-500 text-white rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>
    </div>
  </aside>
);

// Main Analytics Component
const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, [timeRange]);

  const loadData = async () => {
    try {
      setRefreshing(true);
      const analyticsData = await fetchAnalyticsData(timeRange);
      setData(analyticsData);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleExport = () => {
    // In production, this would generate a CSV/PDF report
    console.log('Exporting report...');
    alert('Report export started! Check your downloads.');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 dark:bg-[#101922]">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="flex h-full bg-slate-50 dark:bg-[#101922]">
      {/* Sidebar */}
      <Sidebar
        timeRange={timeRange}
        setTimeRange={setTimeRange}
        onExport={handleExport}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        {/* Breadcrumbs & Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link to="/" className="text-slate-400 text-sm hover:text-blue-500">Spectrum Connect</Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-blue-500 text-sm font-medium">Detailed Analytics</span>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Usage & Conversion Tracking</h1>
          </div>
          <button
            onClick={loadData}
            disabled={refreshing}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Current Conversion Rate"
            value={`${data.conversionRate.toFixed(1)}%`}
            change={1.2}
            changeLabel="+1.2%"
            positive={true}
          />
          <StatCard
            title="Active Churn Rate"
            value={`${data.churnRate.toFixed(1)}%`}
            change={-0.5}
            changeLabel="-0.5%"
            positive={true}
          />
          <StatCard
            title="Avg. Time to Paid"
            value={`${data.avgTimeToPaid} Days`}
            change={-2}
            changeLabel="-2 Days"
            positive={true}
          />
        </div>

        {/* Conversion Funnel */}
        <ConversionFunnel data={data.funnelData} />

        {/* Revenue Trend Chart */}
        <div className="bg-white dark:bg-[#101922] border border-slate-200 dark:border-[#3b4754] rounded-xl p-6 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue Trend</h3>
            <div className="relative">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-slate-100 dark:bg-[#283039] border-none rounded-lg text-xs font-bold py-2 pl-3 pr-8 focus:ring-blue-500/20 cursor-pointer text-slate-900 dark:text-white appearance-none"
              >
                <option value="today">Today</option>
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Last 90 Days</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 11 }}
                  tickLine={{ stroke: '#374151' }}
                />
                <YAxis
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 11 }}
                  tickLine={{ stroke: '#374151' }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value) => [`$${(value as number).toLocaleString()}`, 'Revenue']}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Activity Table */}
        <UserActivityTable
          users={data.recentUsers}
          totalUsers={data.paidSubscriptions}
        />
      </main>
    </div>
  );
};

export default Analytics;
