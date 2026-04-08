import { Outlet, Link, useLocation } from 'react-router-dom';
import { Gamepad2, Menu, X, LogOut, Settings } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { currentUser, logout } = useAuth();

  const navigation = [
    { name: '首页', href: '/' },
    { name: '评测榜单', href: '/leaderboard' },
    { name: '数据集', href: '/datasets' },
    { name: '对比工具', href: '/compare' },
    { name: '关于我们', href: '/about' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <Link to="/" className="flex items-center gap-2">
                  <Gamepad2 className="h-8 w-8 text-blue-800" />
                  <span className="font-bold text-xl text-gray-900">GameGenEval</span>
                </Link>
              </div>
              <nav className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                      isActive(item.href)
                        ? 'border-blue-800 text-blue-800'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
            {currentUser ? (
              <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                {(currentUser.role === 'super_admin' || currentUser.role === 'admin') && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    管理后台
                  </Link>
                )}
                <div className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-full bg-gray-50">
                  <img src={currentUser.avatar} alt="avatar" className="w-6 h-6 rounded-full bg-white border border-gray-200" />
                  <span className="text-sm font-medium text-gray-700">{currentUser.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="text-gray-500 hover:text-red-600 p-2 rounded-md transition-colors"
                  title="退出登录"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                <Link
                  to="/login"
                  className="bg-[#3370FF] text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-[#2b5fd9] transition-colors flex items-center gap-2"
                >
                  飞书 SSO 登录
                </Link>
              </div>
            )}
            <div className="-mr-2 flex items-center sm:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden">
            <div className="pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                    isActive(item.href)
                      ? 'bg-blue-50 border-blue-800 text-blue-800'
                      : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="pt-4 pb-3 border-t border-gray-200">
              <div className="flex items-center px-4 space-x-3">
                <Link
                  to="/login"
                  className="block text-base font-medium text-gray-500 hover:text-gray-800"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  登录
                </Link>
                <Link
                  to="/register"
                  className="block text-base font-medium text-blue-800 hover:text-blue-900"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  注册
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Gamepad2 className="h-6 w-6 text-blue-800" />
                <span className="font-bold text-lg text-gray-900">GameGenEval</span>
              </div>
              <p className="text-gray-500 text-sm max-w-xs">
                专注于评估和对比市面上游戏生成相关大模型/Agent能力的专业平台，为开发者提供客观、全面的模型性能评估数据。
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">快速链接</h3>
              <ul className="space-y-4">
                <li><Link to="/leaderboard" className="text-base text-gray-500 hover:text-gray-900">评测榜单</Link></li>
                <li><Link to="/datasets" className="text-base text-gray-500 hover:text-gray-900">评测数据集</Link></li>
                <li><Link to="/compare" className="text-base text-gray-500 hover:text-gray-900">模型对比</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">联系我们</h3>
              <ul className="space-y-4">
                <li><Link to="/about" className="text-base text-gray-500 hover:text-gray-900">关于团队</Link></li>
                <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">提交模型</a></li>
                <li><a href="#" className="text-base text-gray-500 hover:text-gray-900">反馈建议</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-gray-200 pt-8 flex items-center justify-between">
            <p className="text-base text-gray-400">
              &copy; {new Date().getFullYear()} GameGenEval. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
