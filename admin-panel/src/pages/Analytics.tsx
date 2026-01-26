import { useState, useEffect } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import {
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  RefreshCw,
  Download,
  Globe,
} from 'lucide-react';

// Color scheme matching Haven brand
const COLORS = {
  primary: '#7C3AED',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  blue: '#3B82F6',
  pink: '#EC4899',
  purple: '#8B5CF6',
};

// Generate mock data based on time range
const generateMockData = (days: number) => {
  const now = new Date();
  const dailyUsers = [];
  const revenueData = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = days === 1
      ? date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })
      : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    dailyUsers.push({
      date: dateStr,
      users: Math.floor(Math.random() * 500) + 200,
      newUsers: Math.floor(Math.random() * 100) + 20,
    });

    revenueData.push({
      date: dateStr,
      revenue: Math.floor(Math.random() * 5000) + 1000,
    });
  }

  // Generate hourly data for "today"
  if (days === 1) {
    dailyUsers.length = 0;
    revenueData.length = 0;
    for (let i = 0; i < 24; i++) {
      const hour = i % 12 || 12;
      const ampm = i < 12 ? 'AM' : 'PM';
      dailyUsers.push({
        date: `${hour}${ampm}`,
        users: Math.floor(Math.random() * 100) + 50,
        newUsers: Math.floor(Math.random() * 30) + 5,
      });
      revenueData.push({
        date: `${hour}${ampm}`,
        revenue: Math.floor(Math.random() * 1000) + 200,
      });
    }
  }

  return { dailyUsers, revenueData };
};

// Generate funnel data based on time range
const generateFunnelData = (days: number) => {
  const multiplier = days === 1 ? 0.1 : days === 7 ? 0.3 : days === 30 ? 1 : 3;
  const baseUsers = Math.floor(10000 * multiplier);

  return [
    { step: 'Welcome', users: baseUsers, rate: 100 },
    { step: 'Photo', users: Math.floor(baseUsers * 0.85), rate: 85 },
    { step: 'Basics', users: Math.floor(baseUsers * 0.72), rate: 84.7 },
    { step: 'Goals', users: Math.floor(baseUsers * 0.65), rate: 90.3 },
    { step: 'Interests', users: Math.floor(baseUsers * 0.58), rate: 89.2 },
    { step: 'Complete', users: Math.floor(baseUsers * 0.52), rate: 89.7 },
  ];
};

// Country data
const countryData = [
  { country: 'United States', code: 'US', users: 5420, percent: 42.2, flag: '🇺🇸' },
  { country: 'United Kingdom', code: 'GB', users: 1847, percent: 14.4, flag: '🇬🇧' },
  { country: 'Canada', code: 'CA', users: 1256, percent: 9.8, flag: '🇨🇦' },
  { country: 'Australia', code: 'AU', users: 982, percent: 7.6, flag: '🇦🇺' },
  { country: 'Germany', code: 'DE', users: 654, percent: 5.1, flag: '🇩🇪' },
  { country: 'France', code: 'FR', users: 521, percent: 4.1, flag: '🇫🇷' },
  { country: 'Netherlands', code: 'NL', users: 398, percent: 3.1, flag: '🇳🇱' },
  { country: 'Other', code: 'XX', users: 1769, percent: 13.7, flag: '🌍' },
];

const revenueByPlan = [
  { name: 'Monthly', value: 35000, color: COLORS.primary },
  { name: 'Annual', value: 52000, color: COLORS.success },
  { name: 'Lifetime', value: 18000, color: COLORS.pink },
];

// Subscriber data by plan
const subscribersByPlan = [
  { plan: 'Monthly', subscribers: 2847, revenue: 35000, price: 12.99, color: COLORS.primary, icon: '📅' },
  { plan: 'Annual', subscribers: 1523, revenue: 52000, price: 79.99, color: COLORS.success, icon: '📆' },
  { plan: 'Lifetime', subscribers: 412, revenue: 18000, price: 199.99, color: COLORS.pink, icon: '♾️' },
];

const recentEvents = [
  { id: 1, event: 'purchase_completed', user: 'alex@email.com', plan: 'Annual', time: '2 min ago' },
  { id: 2, event: 'onboarding_completed', user: 'sarah@email.com', time: '5 min ago' },
  { id: 3, event: 'message_sent', user: 'mike@email.com', count: 5, time: '8 min ago' },
  { id: 4, event: 'companion_call_started', user: 'emma@email.com', companion: 'Sophia', time: '12 min ago' },
  { id: 5, event: 'lesson_completed', user: 'john@email.com', lesson: 'Active Listening', time: '15 min ago' },
  { id: 6, event: 'purchase_completed', user: 'lisa@email.com', plan: 'Monthly', time: '18 min ago' },
  { id: 7, event: 'onboarding_started', user: 'tom@email.com', time: '22 min ago' },
  { id: 8, event: 'paywall_viewed', user: 'amy@email.com', source: 'onboarding', time: '25 min ago' },
];

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  iconBg: string;
}

const StatCard = ({ title, value, change, icon, iconBg }: StatCardProps) => (
  <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-gray-400 text-sm mb-1">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        <div className={`flex items-center gap-1 mt-2 text-sm ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          <span>{Math.abs(change)}% vs last period</span>
        </div>
      </div>
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
    </div>
  </div>
);

interface OnboardingFunnelProps {
  funnelData: Array<{ step: string; users: number; rate: number }>;
}

const OnboardingFunnel = ({ funnelData }: OnboardingFunnelProps) => {
  const maxUsers = funnelData[0].users;

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-white font-semibold text-lg mb-6">Onboarding Funnel</h3>
      <div className="space-y-5">
        {funnelData.map((step, index) => {
          const width = (step.users / maxUsers) * 100;
          const dropOff = index > 0 ? funnelData[index - 1].users - step.users : 0;
          const conversionRate = index > 0
            ? ((step.users / funnelData[index - 1].users) * 100).toFixed(1)
            : '100';

          return (
            <div key={step.step}>
              {/* Header row with step name, users, drop-off, and conversion */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-medium">
                    {index + 1}
                  </span>
                  <span className="text-gray-300 font-medium">{step.step}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  {index > 0 && (
                    <span className="text-green-400 bg-green-400/10 px-2 py-0.5 rounded text-xs font-medium">
                      {conversionRate}%
                    </span>
                  )}
                  {dropOff > 0 && (
                    <span className="text-red-400 text-xs">-{dropOff.toLocaleString()}</span>
                  )}
                  <span className="text-white font-medium min-w-[60px] text-right">{step.users.toLocaleString()}</span>
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-8 bg-gray-700 rounded-lg overflow-hidden">
                <div
                  className="h-full rounded-lg transition-all duration-500 ease-out"
                  style={{
                    width: `${width}%`,
                    background: `linear-gradient(90deg, ${COLORS.success} 0%, ${COLORS.primary} 100%)`,
                    opacity: 1 - (index * 0.08),
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="flex justify-between items-center">
          <span className="text-gray-400">Overall Conversion</span>
          <span className="text-2xl font-bold text-green-400">
            {((funnelData[funnelData.length - 1].users / funnelData[0].users) * 100).toFixed(1)}%
          </span>
        </div>
      </div>
    </div>
  );
};

const CountriesCard = () => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-lg">Users by Country</h3>
        <Globe className="w-5 h-5 text-gray-400" />
      </div>
      <div className="space-y-3">
        {countryData.map((country) => (
          <div key={country.code} className="flex items-center gap-3">
            <span className="text-xl">{country.flag}</span>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-300 text-sm">{country.country}</span>
                <span className="text-white text-sm font-medium">{country.users.toLocaleString()}</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-blue-500"
                  style={{ width: `${country.percent}%` }}
                />
              </div>
            </div>
            <span className="text-gray-500 text-xs w-12 text-right">{country.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SubscribersCard = () => {
  const totalSubscribers = subscribersByPlan.reduce((sum, p) => sum + p.subscribers, 0);

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-lg">Subscribers by Plan</h3>
        <span className="text-gray-400 text-sm">{totalSubscribers.toLocaleString()} total</span>
      </div>
      <div className="space-y-4">
        {subscribersByPlan.map((plan) => {
          const percent = ((plan.subscribers / totalSubscribers) * 100).toFixed(1);
          return (
            <div key={plan.plan} className="bg-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{plan.icon}</span>
                  <span className="text-white font-medium">{plan.plan}</span>
                </div>
                <span
                  className="text-xs font-medium px-2 py-1 rounded"
                  style={{ backgroundColor: `${plan.color}20`, color: plan.color }}
                >
                  ${plan.price}/
                  {plan.plan === 'Monthly' ? 'mo' : plan.plan === 'Annual' ? 'yr' : 'once'}
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-bold text-white">{plan.subscribers.toLocaleString()}</span>
                <span className="text-gray-400 text-sm">{percent}%</span>
              </div>
              <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${percent}%`, backgroundColor: plan.color }}
                />
              </div>
              <div className="mt-2 text-xs text-gray-400">
                Revenue: <span className="text-white">${plan.revenue.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const EventFeed = () => {
  const getEventIcon = (event: string) => {
    switch (event) {
      case 'purchase_completed':
        return <DollarSign className="w-4 h-4 text-green-400" />;
      case 'onboarding_completed':
        return <Users className="w-4 h-4 text-blue-400" />;
      case 'message_sent':
        return <Activity className="w-4 h-4 text-purple-400" />;
      case 'companion_call_started':
        return <Activity className="w-4 h-4 text-pink-400" />;
      case 'lesson_completed':
        return <TrendingUp className="w-4 h-4 text-yellow-400" />;
      default:
        return <Activity className="w-4 h-4 text-gray-400" />;
    }
  };

  const getEventDescription = (evt: typeof recentEvents[0]) => {
    switch (evt.event) {
      case 'purchase_completed':
        return `Purchased ${evt.plan} subscription`;
      case 'onboarding_completed':
        return 'Completed onboarding';
      case 'onboarding_started':
        return 'Started onboarding';
      case 'message_sent':
        return `Sent ${evt.count} messages`;
      case 'companion_call_started':
        return `Started call with ${evt.companion}`;
      case 'lesson_completed':
        return `Completed "${evt.lesson}"`;
      case 'paywall_viewed':
        return `Viewed paywall (${evt.source})`;
      default:
        return evt.event.replace(/_/g, ' ');
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold text-lg">Recent Activity</h3>
        <button className="text-gray-400 hover:text-white transition-colors">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-3 max-h-[350px] overflow-y-auto">
        {recentEvents.map((evt) => (
          <div
            key={evt.id}
            className="flex items-start gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
              {getEventIcon(evt.event)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{evt.user}</p>
              <p className="text-gray-400 text-sm">{getEventDescription(evt)}</p>
            </div>
            <span className="text-gray-500 text-xs whitespace-nowrap">{evt.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [data, setData] = useState(generateMockData(30));
  const [funnelData, setFunnelData] = useState(generateFunnelData(30));
  const [isLoading, setIsLoading] = useState(false);

  const getDaysFromRange = (range: string) => {
    switch (range) {
      case 'today': return 1;
      case '7d': return 7;
      case '30d': return 30;
      case '90d': return 90;
      default: return 30;
    }
  };

  const refreshData = () => {
    setIsLoading(true);
    const days = getDaysFromRange(timeRange);
    setTimeout(() => {
      setData(generateMockData(days));
      setFunnelData(generateFunnelData(days));
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    refreshData();
  }, [timeRange]);

  const days = getDaysFromRange(timeRange);

  // Calculate stats based on time range
  const getStats = () => {
    const multiplier = days === 1 ? 0.03 : days === 7 ? 0.25 : days === 30 ? 1 : 3;
    return {
      downloads: Math.floor(8420 * multiplier),
      totalUsers: Math.floor(12847 * multiplier),
      retentionRate: 34.2 + (Math.random() * 5 - 2.5),
      conversionRate: 8.4 + (Math.random() * 2 - 1),
      mrr: Math.floor(105200 * (days === 1 ? 1 : days === 7 ? 1 : days === 30 ? 1 : 1)),
    };
  };

  const stats = getStats();

  return (
    <div className="p-8 bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
          <p className="text-gray-400 mt-1">Track user behavior and revenue metrics</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-2 pr-10 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="today">Today</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <button
            onClick={refreshData}
            className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition-colors"
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stat Cards - 6 cards in 2 rows on large screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <StatCard
          title="Downloads"
          value={stats.downloads.toLocaleString()}
          change={18.3}
          icon={<Download className="w-5 h-5 text-white" />}
          iconBg="bg-cyan-500"
        />
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          change={12.5}
          icon={<Users className="w-5 h-5 text-white" />}
          iconBg="bg-blue-500"
        />
        <StatCard
          title="Retention Rate"
          value={`${stats.retentionRate.toFixed(1)}%`}
          change={2.1}
          icon={<TrendingUp className="w-5 h-5 text-white" />}
          iconBg="bg-green-500"
        />
        <StatCard
          title="Conversion Rate"
          value={`${stats.conversionRate.toFixed(1)}%`}
          change={-1.1}
          icon={<Activity className="w-5 h-5 text-white" />}
          iconBg="bg-purple-500"
        />
        <StatCard
          title="MRR"
          value={`$${stats.mrr.toLocaleString()}`}
          change={15.8}
          icon={<DollarSign className="w-5 h-5 text-white" />}
          iconBg="bg-pink-500"
        />
        <StatCard
          title="Onboarding Rate"
          value="52.0%"
          change={3.2}
          icon={<Users className="w-5 h-5 text-white" />}
          iconBg="bg-amber-500"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Onboarding Funnel - Takes 2 columns */}
        <div className="lg:col-span-2">
          <OnboardingFunnel funnelData={funnelData} />
        </div>

        {/* Revenue by Plan - Pie Chart */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-white font-semibold text-lg mb-4">Revenue by Plan</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueByPlan}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {revenueByPlan.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value) => [`$${(value as number).toLocaleString()}`, 'Revenue']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {revenueByPlan.map((plan) => (
              <div key={plan.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: plan.color }} />
                <span className="text-gray-400 text-sm">{plan.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Daily Active Users */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-white font-semibold text-lg mb-4">
            {timeRange === 'today' ? 'Hourly Active Users' : 'Daily Active Users'}
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.dailyUsers}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickLine={{ stroke: '#374151' }}
                />
                <YAxis
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickLine={{ stroke: '#374151' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="users"
                  stroke={COLORS.primary}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorUsers)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-white font-semibold text-lg mb-4">Revenue Trend</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickLine={{ stroke: '#374151' }}
                />
                <YAxis
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickLine={{ stroke: '#374151' }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value) => [`$${(value as number).toLocaleString()}`, 'Revenue']}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke={COLORS.success}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row - Subscribers by Plan and Countries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Subscribers by Plan */}
        <SubscribersCard />

        {/* Countries */}
        <CountriesCard />
      </div>

      {/* Bottom Row - Event Feed and New Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Event Activity Feed */}
        <EventFeed />

        {/* New Users by Day */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-white font-semibold text-lg mb-4">
            {timeRange === 'today' ? 'Hourly Signups' : 'New User Signups'}
          </h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.dailyUsers.slice(-(timeRange === 'today' ? 24 : 14))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 10 }}
                  tickLine={{ stroke: '#374151' }}
                />
                <YAxis
                  stroke="#9CA3AF"
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  tickLine={{ stroke: '#374151' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="newUsers" fill={COLORS.blue} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
