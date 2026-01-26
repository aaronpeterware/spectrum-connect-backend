import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { BookOpen, Layers, FileText, LayoutDashboard, BarChart3, MessageSquare } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-dark">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gray-900 border-r border-gray-800">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold">Haven</h1>
              <p className="text-gray-400 text-sm">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="px-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(item.path));
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-gray-400 text-sm">
              Upload courses weekly to keep content fresh
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 min-h-screen">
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
      </div>
    </div>
  );
}

export default App;
