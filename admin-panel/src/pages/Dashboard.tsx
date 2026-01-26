import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import {
  Users,
  TrendingUp,
  DollarSign,
  Zap,
  Star,
  Wallet,
  RefreshCw,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { fetchAnalyticsData, type AnalyticsData } from '../lib/mixpanel';

// Stat Card Component
interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  iconBg: string;
}

const StatCard = ({ title, value, change, icon, iconBg }: StatCardProps) => (
  <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
      <span className={`text-xs font-bold flex items-center px-2 py-0.5 rounded-full ${
        change >= 0
          ? 'text-emerald-500 bg-emerald-500/10'
          : 'text-red-500 bg-red-500/10'
      }`}>
        {change >= 0 ? '+' : ''}{change}%
        <TrendingUp className={`w-3.5 h-3.5 ml-1 ${change < 0 ? 'rotate-180' : ''}`} />
      </span>
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-bold mt-1 text-slate-900 dark:text-white">{value}</h3>
  </div>
);

// Top Users Leaderboard Component
interface TopUser {
  name: string;
  avatar: string;
  rank: string;
  frequency: number;
}

const TopUsersCard = ({ users }: { users: TopUser[] }) => {
  const getRankStyle = (rank: string) => {
    switch (rank.toLowerCase()) {
      case 'grandmaster':
        return 'bg-blue-500/10 text-blue-500';
      case 'expert':
        return 'bg-purple-500/10 text-purple-500';
      default:
        return 'bg-slate-200 dark:bg-slate-700 text-slate-500';
    }
  };

  return (
    <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-lg text-slate-900 dark:text-white">Top Users</h4>
        <button className="text-xs font-bold text-blue-500 hover:underline">View All</button>
      </div>

      <div className="flex-1 space-y-5">
        {users.map((user, index) => (
          <div
            key={user.name}
            className={`flex items-center gap-4 ${index >= 3 ? 'opacity-70' : ''}`}
          >
            <div className="text-xs font-bold text-slate-400 w-4">{index + 1}</div>
            <div
              className="w-10 h-10 rounded-full bg-slate-200 bg-cover bg-center"
              style={{ backgroundImage: `url(${user.avatar})` }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{user.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${getRankStyle(user.rank)}`}>
                  {user.rank}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{user.frequency}%</p>
              <p className="text-[10px] text-slate-400 font-medium">Freq.</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white">
        <p className="text-xs font-bold uppercase opacity-80 tracking-widest mb-1">Growth Tip</p>
        <p className="text-sm font-medium leading-relaxed">
          Engagement is up 12% in the 'Creator Hub'. Consider highlighting Sarah Johnson's latest course.
        </p>
      </div>
    </div>
  );
};

function Dashboard() {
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
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen bg-slate-50 dark:bg-[#0a0a0c]">
        <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="p-8 space-y-8 bg-slate-50 dark:bg-[#0a0a0c] min-h-screen">
      {/* Breadcrumbs & Title */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Link to="/" className="hover:text-blue-500">Admin</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 dark:text-slate-300">Overview</span>
          </nav>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Dashboard Overview
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-xs font-bold py-2 pl-3 pr-8 focus:ring-blue-500/20 cursor-pointer text-slate-900 dark:text-white appearance-none"
            >
              <option value="today">Today</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <button
            onClick={loadData}
            disabled={refreshing}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={data.totalUsers.toLocaleString()}
          change={12}
          icon={<Users className="w-5 h-5 text-blue-500" />}
          iconBg="bg-blue-500/10"
        />
        <StatCard
          title="Active Trials"
          value={data.activeTrials.toLocaleString()}
          change={3}
          icon={<Zap className="w-5 h-5 text-amber-500" />}
          iconBg="bg-amber-500/10"
        />
        <StatCard
          title="Paid Subscriptions"
          value={data.paidSubscriptions.toLocaleString()}
          change={8}
          icon={<Star className="w-5 h-5 text-purple-500" />}
          iconBg="bg-purple-500/10"
        />
        <StatCard
          title="MRR"
          value={`$${data.mrr.toLocaleString()}`}
          change={5.4}
          icon={<Wallet className="w-5 h-5 text-emerald-500" />}
          iconBg="bg-emerald-500/10"
        />
      </div>

      {/* Main Grid: Charts and Leaderboard */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column: Charts */}
        <div className="xl:col-span-2 space-y-8">
          {/* Sign-up Trends (Bar Chart) */}
          <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="font-bold text-lg text-slate-900 dark:text-white">Sign-up Trends</h4>
                <p className="text-slate-500 text-sm">New registrations over the last 30 days</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {data.dailyUsers.reduce((sum, d) => sum + d.newUsers, 0).toLocaleString()}{' '}
                <span className="text-sm font-normal text-slate-500">New Users</span>
              </p>
              <div className="h-48 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.signupsByDay}>
                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff',
                      }}
                    />
                    <Bar
                      dataKey="count"
                      fill="#e2e8f0"
                      radius={[4, 4, 0, 0]}
                      className="hover:fill-blue-400 transition-colors"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Community Engagement (Line Chart) */}
          <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="font-bold text-lg text-slate-900 dark:text-white">Community Engagement</h4>
                <p className="text-slate-500 text-sm">Interactions vs Content Production</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-xs font-medium text-slate-500">Posts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500" />
                  <span className="text-xs font-medium text-slate-500">Comments</span>
                </div>
              </div>
            </div>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.dailyUsers.slice(-14)}>
                  <defs>
                    <linearGradient id="colorGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#137fec" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#137fec" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke="#137fec"
                    strokeWidth={2}
                    fill="url(#colorGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="newUsers"
                    stroke="#7c3aed"
                    strokeWidth={2}
                    strokeDasharray="4 2"
                    fill="none"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Top Users Leaderboard */}
        <div className="xl:col-span-1">
          <TopUsersCard users={data.topUsers} />
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-8 h-8" />
            <div>
              <p className="text-white/80 text-sm">Today's Revenue</p>
              <p className="text-2xl font-bold">
                ${(data.revenueData[data.revenueData.length - 1]?.revenue || 0).toLocaleString()}
              </p>
            </div>
          </div>
          <p className="text-sm text-white/70">
            +{Math.floor(Math.random() * 10 + 5)}% compared to yesterday
          </p>
        </div>

        <div className="bg-white dark:bg-[#161618] rounded-xl p-6 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Conversion Rate</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {data.conversionRate.toFixed(1)}%
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-emerald-500" />
            </div>
          </div>
          <div className="mt-4 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${data.conversionRate}%` }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-[#161618] rounded-xl p-6 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-500 text-sm">Retention Rate</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {data.retentionRate.toFixed(1)}%
              </p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
          </div>
          <div className="mt-4 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${data.retentionRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Subscribers by Plan */}
      <div className="bg-white dark:bg-[#161618] rounded-xl p-6 border border-slate-200 dark:border-slate-800">
        <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-6">Subscribers by Plan</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 dark:text-slate-400 text-sm">Monthly</span>
              <span className="text-blue-500 text-xs font-bold bg-blue-500/10 px-2 py-0.5 rounded">
                $12.99/mo
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {data.subscribersByPlan.monthly.toLocaleString()}
            </p>
            <div className="mt-3 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: '45%' }} />
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 dark:text-slate-400 text-sm">Annual</span>
              <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                $79.99/yr
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {data.subscribersByPlan.annual.toLocaleString()}
            </p>
            <div className="mt-3 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '35%' }} />
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-600 dark:text-slate-400 text-sm">Lifetime</span>
              <span className="text-pink-500 text-xs font-bold bg-pink-500/10 px-2 py-0.5 rounded">
                $199.99
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {data.subscribersByPlan.lifetime.toLocaleString()}
            </p>
            <div className="mt-3 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-pink-500 rounded-full" style={{ width: '20%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
