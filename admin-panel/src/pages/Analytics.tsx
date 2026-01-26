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

// Mock data for the dashboard
const generateMockData = () => {
  const now = new Date();
  const dailyUsers = [];
  const revenueData = [];

  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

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

  return { dailyUsers, revenueData };
};

const funnelData = [
  { step: 'Welcome', users: 10000, rate: 100 },
  { step: 'Photo', users: 8500, rate: 85 },
  { step: 'Basics', users: 7200, rate: 84.7 },
  { step: 'Goals', users: 6500, rate: 90.3 },
  { step: 'Interests', users: 5800, rate: 89.2 },
  { step: 'Complete', users: 5200, rate: 89.7 },
];

const revenueByPlan = [
  { name: 'Monthly', value: 35000, color: COLORS.primary },
  { name: 'Annual', value: 52000, color: COLORS.success },
  { name: 'Lifetime', value: 18000, color: COLORS.pink },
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
  <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-gray-400 text-sm mb-1">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        <div className={`flex items-center gap-1 mt-2 text-sm ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          <span>{Math.abs(change)}% vs last period</span>
        </div>
      </div>
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>
    </div>
  </div>
);

const OnboardingFunnel = () => {
  const maxUsers = funnelData[0].users;

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <h3 className="text-white font-semibold text-lg mb-6">Onboarding Funnel</h3>
      <div className="space-y-4">
        {funnelData.map((step, index) => {
          const width = (step.users / maxUsers) * 100;
          const dropOff = index > 0 ? funnelData[index - 1].users - step.users : 0;

          return (
            <div key={step.step} className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-medium">
                    {index + 1}
                  </span>
                  <span className="text-gray-300 font-medium">{step.step}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-white font-medium">{step.users.toLocaleString()}</span>
                  {dropOff > 0 && (
                    <span className="text-red-400">-{dropOff.toLocaleString()}</span>
                  )}
                </div>
              </div>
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
              {index > 0 && (
                <div className="absolute right-0 -top-1 text-xs text-gray-500">
                  {step.rate.toFixed(1)}% conversion
                </div>
              )}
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
      <div className="space-y-3 max-h-[400px] overflow-y-auto">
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
  const [data, setData] = useState(generateMockData());
  const [isLoading, setIsLoading] = useState(false);

  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setData(generateMockData());
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    refreshData();
  }, [timeRange]);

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

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Users"
          value="12,847"
          change={12.5}
          icon={<Users className="w-6 h-6 text-white" />}
          iconBg="bg-blue-500"
        />
        <StatCard
          title="Onboarding Rate"
          value="52.0%"
          change={3.2}
          icon={<TrendingUp className="w-6 h-6 text-white" />}
          iconBg="bg-green-500"
        />
        <StatCard
          title="Conversion Rate"
          value="8.4%"
          change={-1.1}
          icon={<Activity className="w-6 h-6 text-white" />}
          iconBg="bg-purple-500"
        />
        <StatCard
          title="MRR"
          value="$105,200"
          change={15.8}
          icon={<DollarSign className="w-6 h-6 text-white" />}
          iconBg="bg-pink-500"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Onboarding Funnel - Takes 2 columns */}
        <div className="lg:col-span-2">
          <OnboardingFunnel />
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
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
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
          <h3 className="text-white font-semibold text-lg mb-4">Daily Active Users</h3>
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
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Revenue']}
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

      {/* Event Activity & New Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Event Activity Feed */}
        <EventFeed />

        {/* New Users by Day */}
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h3 className="text-white font-semibold text-lg mb-4">New User Signups</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.dailyUsers.slice(-14)}>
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
