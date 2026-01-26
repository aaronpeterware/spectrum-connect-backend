import { Routes, Route, Link, useLocation } from 'react-router-dom';
import {
  Layers,
  FileText,
  LayoutDashboard,
  BarChart3,
  MessageSquare,
  Users,
  CreditCard,
  Settings,
  HelpCircle,
  LogOut,
  Waves,
  Bell,
  Calendar,
  Search,
} from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Modules from './pages/Modules';
import Lessons from './pages/Lessons';
import ModuleEditor from './pages/ModuleEditor';
import LessonEditor from './pages/LessonEditor';
import Analytics from './pages/Analytics';
import Feedback from './pages/Feedback';

function App() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/feedback', label: 'Feedback', icon: MessageSquare },
    { path: '/modules', label: 'Modules', icon: Layers },
    { path: '/lessons', label: 'Lessons', icon: FileText },
  ];

  const secondaryNavItems = [
    { path: '/users', label: 'Users', icon: Users },
    { path: '/billing', label: 'Billing', icon: CreditCard },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0a0c] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-white dark:bg-[#161618] sticky top-0 h-screen">
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
            <Waves className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">Spectrum Connect</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Admin Console</p>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(item.path));
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-500/10 text-blue-500 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}

          {/* Divider */}
          <div className="my-4 border-t border-slate-200 dark:border-slate-800" />

          {/* Secondary Navigation */}
          {secondaryNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <Link
            to="/support"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">Support</span>
          </Link>

          {/* User Profile */}
          <div className="flex items-center gap-3 p-3 mt-2 rounded-xl bg-slate-100 dark:bg-slate-800/50">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
              A
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-semibold truncate text-slate-900 dark:text-white">Alex Rivera</p>
              <p className="text-[10px] text-slate-500 truncate">Super Admin</p>
            </div>
            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-[#161618]/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-500 text-slate-900 dark:text-white"
                placeholder="Search communities, users, or transactions..."
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#161618]" />
            </button>
            <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
              <Calendar className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/modules" element={<Modules />} />
            <Route path="/modules/new" element={<ModuleEditor />} />
            <Route path="/modules/:id" element={<ModuleEditor />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/lessons/new" element={<LessonEditor />} />
            <Route path="/lessons/:id" element={<LessonEditor />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
