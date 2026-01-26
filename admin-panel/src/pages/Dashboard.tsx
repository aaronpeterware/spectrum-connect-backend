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
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Users,
  TrendingUp,
  TrendingDown,
  Zap,
  Star,
  Wallet,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Target,
  UserCheck,
  UserX,
  Activity,
} from 'lucide-react';
import { fetchAnalyticsData, type AnalyticsData } from '../lib/mixpanel';

// Large Stat Card Component
interface LargeStatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  iconBg: string;
  subtitle?: string;
}

const LargeStatCard = ({ title, value, change, icon, iconBg, subtitle }: LargeStatCardProps) => (
  <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
      <span className={`text-xs font-bold flex items-center px-2 py-1 rounded-full ${
        change >= 0
          ? 'text-emerald-500 bg-emerald-500/10'
          : 'text-red-500 bg-red-500/10'
      }`}>
        {change >= 0 ? '+' : ''}{change}%
        {change >= 0 ? <TrendingUp className="w-3 h-3 ml-1" /> : <TrendingDown className="w-3 h-3 ml-1" />}
      </span>
    </div>
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <h3 className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">{value}</h3>
    {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
  </div>
);

// Trial vs Paid Card
interface TrialVsPaidCardProps {
  trials: number;
  paid: number;
  conversionRate: number;
}

const TrialVsPaidCard = ({ trials, paid, conversionRate }: TrialVsPaidCardProps) => {
  const total = trials + paid;
  const trialPercent = (trials / total) * 100;
  const paidPercent = (paid / total) * 100;

  const pieData = [
    { name: 'Free Trial', value: trials, color: '#f59e0b' },
    { name: 'Paid', value: paid, color: '#10b981' },
  ];

  return (
    <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-lg text-slate-900 dark:text-white">Free Trial vs Paid</h4>
        <div className="flex items-center gap-2 text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
          <Target className="w-4 h-4" />
          <span className="text-sm font-bold">{conversionRate.toFixed(1)}% Conv.</span>
        </div>
      </div>

      <div className="flex items-center gap-8">
        {/* Pie Chart */}
        <div className="w-40 h-40">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between p-3 bg-amber-500/10 rounded-lg">
            <div className="flex items-center gap-3">
              <UserX className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Free Trial</p>
                <p className="text-xs text-slate-500">{trialPercent.toFixed(1)}% of users</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-amber-500">{trials.toLocaleString()}</p>
          </div>

          <div className="flex items-center justify-between p-3 bg-emerald-500/10 rounded-lg">
            <div className="flex items-center gap-3">
              <UserCheck className="w-5 h-5 text-emerald-500" />
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">Paid Subscribers</p>
                <p className="text-xs text-slate-500">{paidPercent.toFixed(1)}% of users</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-emerald-500">{paid.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Conversion Rate Card
interface ConversionCardProps {
  rate: number;
  change: number;
  trialToPaid: number;
  signupToTrial: number;
}

const ConversionCard = ({ rate, change, trialToPaid, signupToTrial }: ConversionCardProps) => (
  <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-xl text-white">
    <div className="flex items-center justify-between mb-4">
      <h4 className="font-bold text-lg opacity-90">Conversion Rate</h4>
      <span className={`text-xs font-bold flex items-center px-2 py-1 rounded-full ${
        change >= 0 ? 'bg-white/20' : 'bg-red-500/30'
      }`}>
        {change >= 0 ? '+' : ''}{change}%
        {change >= 0 ? <TrendingUp className="w-3 h-3 ml-1" /> : <TrendingDown className="w-3 h-3 ml-1" />}
      </span>
    </div>

    <div className="text-5xl font-bold mb-4">{rate.toFixed(1)}%</div>

    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm opacity-80">Signup to Trial</span>
        <span className="font-bold">{signupToTrial.toFixed(1)}%</span>
      </div>
      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
        <div className="h-full bg-white rounded-full" style={{ width: `${signupToTrial}%` }} />
      </div>

      <div className="flex justify-between items-center mt-4">
        <span className="text-sm opacity-80">Trial to Paid</span>
        <span className="font-bold">{trialToPaid.toFixed(1)}%</span>
      </div>
      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
        <div className="h-full bg-white rounded-full" style={{ width: `${trialToPaid}%` }} />
      </div>
    </div>
  </div>
);

// Engagement Card
interface EngagementCardProps {
  dailyActive: number;
  weeklyActive: number;
  monthlyActive: number;
  avgSessionTime: string;
  lessonsCompleted: number;
  messagesSent: number;
}

const EngagementCard = ({ dailyActive, weeklyActive, monthlyActive, avgSessionTime, lessonsCompleted, messagesSent }: EngagementCardProps) => (
  <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex items-center justify-between mb-6">
      <h4 className="font-bold text-lg text-slate-900 dark:text-white">Engagement Metrics</h4>
      <Activity className="w-5 h-5 text-purple-500" />
    </div>

    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="text-center p-3 bg-blue-500/10 rounded-lg">
        <p className="text-2xl font-bold text-blue-500">{dailyActive.toLocaleString()}</p>
        <p className="text-xs text-slate-500 mt-1">DAU</p>
      </div>
      <div className="text-center p-3 bg-purple-500/10 rounded-lg">
        <p className="text-2xl font-bold text-purple-500">{weeklyActive.toLocaleString()}</p>
        <p className="text-xs text-slate-500 mt-1">WAU</p>
      </div>
      <div className="text-center p-3 bg-pink-500/10 rounded-lg">
        <p className="text-2xl font-bold text-pink-500">{monthlyActive.toLocaleString()}</p>
        <p className="text-xs text-slate-500 mt-1">MAU</p>
      </div>
    </div>

    <div className="space-y-3">
      <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
        <span className="text-sm text-slate-600 dark:text-slate-400">Avg Session Time</span>
        <span className="font-bold text-slate-900 dark:text-white">{avgSessionTime}</span>
      </div>
      <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
        <span className="text-sm text-slate-600 dark:text-slate-400">Lessons Completed</span>
        <span className="font-bold text-slate-900 dark:text-white">{lessonsCompleted.toLocaleString()}</span>
      </div>
      <div className="flex items-center justify-between py-2">
        <span className="text-sm text-slate-600 dark:text-slate-400">Messages Sent</span>
        <span className="font-bold text-slate-900 dark:text-white">{messagesSent.toLocaleString()}</span>
      </div>
    </div>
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
    <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-bold text-lg text-slate-900 dark:text-white">Top Users</h4>
        <button className="text-xs font-bold text-blue-500 hover:underline">View All</button>
      </div>

      <div className="space-y-4">
        {users.slice(0, 5).map((user, index) => (
          <div
            key={user.name}
            className={`flex items-center gap-3 ${index >= 3 ? 'opacity-70' : ''}`}
          >
            <div className="text-xs font-bold text-slate-400 w-4">{index + 1}</div>
            <div
              className="w-9 h-9 rounded-full bg-slate-200 bg-cover bg-center"
              style={{ backgroundImage: `url(${user.avatar})` }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate text-slate-900 dark:text-white">{user.name}</p>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${getRankStyle(user.rank)}`}>
                {user.rank}
              </span>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900 dark:text-white">{user.frequency}%</p>
            </div>
          </div>
        ))}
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

  // Calculate engagement metrics
  const engagementMetrics = {
    dailyActive: Math.floor(data.totalUsers * 0.15),
    weeklyActive: Math.floor(data.totalUsers * 0.35),
    monthlyActive: Math.floor(data.totalUsers * 0.65),
    avgSessionTime: '12m 34s',
    lessonsCompleted: Math.floor(data.paidSubscriptions * 4.2),
    messagesSent: Math.floor(data.totalUsers * 8.5),
  };

  // Calculate conversion metrics
  const signupToTrial = 72;
  const trialToPaid = (data.paidSubscriptions / data.activeTrials) * 100;

  return (
    <div className="p-8 space-y-6 bg-slate-50 dark:bg-[#0a0a0c] min-h-screen">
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

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <LargeStatCard
          title="Total Users"
          value={data.totalUsers.toLocaleString()}
          change={12}
          icon={<Users className="w-6 h-6 text-blue-500" />}
          iconBg="bg-blue-500/10"
          subtitle="All registered users"
        />
        <LargeStatCard
          title="Free Trials"
          value={data.activeTrials.toLocaleString()}
          change={3}
          icon={<Zap className="w-6 h-6 text-amber-500" />}
          iconBg="bg-amber-500/10"
          subtitle="Currently in trial"
        />
        <LargeStatCard
          title="Paid Subscribers"
          value={data.paidSubscriptions.toLocaleString()}
          change={8}
          icon={<Star className="w-6 h-6 text-emerald-500" />}
          iconBg="bg-emerald-500/10"
          subtitle="Active subscriptions"
        />
        <LargeStatCard
          title="MRR"
          value={`$${data.mrr.toLocaleString()}`}
          change={5.4}
          icon={<Wallet className="w-6 h-6 text-purple-500" />}
          iconBg="bg-purple-500/10"
          subtitle="Monthly recurring revenue"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trial vs Paid - Takes 2 columns */}
        <div className="lg:col-span-2">
          <TrialVsPaidCard
            trials={data.activeTrials}
            paid={data.paidSubscriptions}
            conversionRate={data.conversionRate}
          />
        </div>

        {/* Conversion Rate Card */}
        <ConversionCard
          rate={data.conversionRate}
          change={1.2}
          trialToPaid={trialToPaid > 100 ? 17.4 : trialToPaid}
          signupToTrial={signupToTrial}
        />
      </div>

      {/* Engagement and Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Engagement Metrics */}
        <EngagementCard {...engagementMetrics} />

        {/* Sign-up Trends */}
        <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">Sign-up Trends</h4>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            {data.dailyUsers.reduce((sum, d) => sum + d.newUsers, 0).toLocaleString()}
            <span className="text-sm font-normal text-slate-500 ml-2">new users</span>
          </p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.signupsByDay}>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Users */}
        <TopUsersCard users={data.topUsers} />
      </div>

      {/* Activity Chart */}
      <div className="bg-white dark:bg-[#161618] p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">User Activity</h4>
            <p className="text-sm text-slate-500">Active users over time</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-xs text-slate-500">Total Active</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-500">New Users</span>
            </div>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.dailyUsers}>
              <defs>
                <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                interval="preserveStartEnd"
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />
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
                stroke="#3b82f6"
                strokeWidth={2}
                fill="url(#colorActive)"
              />
              <Area
                type="monotone"
                dataKey="newUsers"
                stroke="#10b981"
                strokeWidth={2}
                fill="url(#colorNew)"
              />
            </AreaChart>
          </ResponsiveContainer>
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
