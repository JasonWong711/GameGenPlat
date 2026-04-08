import { User, Star, Settings, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Profile() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col items-center mb-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-800 mb-4">
                <User className="h-10 w-10" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">测试用户</h2>
              <p className="text-sm text-gray-500">test@example.com</p>
            </div>
            
            <nav className="space-y-1">
              <a href="#" className="bg-blue-50 text-blue-800 flex items-center px-4 py-2.5 text-sm font-medium rounded-lg">
                <Star className="mr-3 h-5 w-5 flex-shrink-0" />
                我的收藏
              </a>
              <a href="#" className="text-gray-600 hover:bg-gray-50 hover:text-gray-900 flex items-center px-4 py-2.5 text-sm font-medium rounded-lg">
                <Settings className="mr-3 h-5 w-5 flex-shrink-0" />
                账号设置
              </a>
              <Link to="/" className="text-red-600 hover:bg-red-50 flex items-center px-4 py-2.5 text-sm font-medium rounded-lg mt-4">
                <LogOut className="mr-3 h-5 w-5 flex-shrink-0" />
                退出登录
              </Link>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">我收藏的模型</h3>
            
            <div className="space-y-4">
              {[
                { id: '1', name: 'GPT-4 GameDev', type: '大语言模型', score: 88.5 },
                { id: '4', name: 'CodeLlama-34B-Game', type: '代码生成模型', score: 82.1 }
              ].map(model => (
                <div key={model.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center text-blue-800 font-bold">
                      {model.name.charAt(0)}
                    </div>
                    <div>
                      <Link to={`/model/${model.id}`} className="font-medium text-gray-900 hover:text-blue-600">
                        {model.name}
                      </Link>
                      <div className="text-sm text-gray-500 mt-0.5">{model.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      评分: {model.score}
                    </span>
                    <button className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors">
                      取消收藏
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
