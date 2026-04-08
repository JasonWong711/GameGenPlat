import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, BarChart2, Github } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

export default function Home() {
  const { models } = useData();
  const topModels = [...models].sort((a, b) => b.scores.overall - a.scores.overall).slice(0, 5);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-[#0a1128] text-white py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              GameGenBench
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 mb-8 font-light">
              全面、客观、专业的游戏生成大模型能力评测基准。通过多维度测试，为您评估大语言模型在游戏代码生成、逻辑推理和创意设计方面的真实表现。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/leaderboard"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded text-[#0a1128] bg-white hover:bg-gray-100 transition-colors"
              >
                <BarChart2 className="mr-2 h-5 w-5" />
                查看评测榜单
              </Link>
              <Link
                to="/datasets"
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-400 text-base font-medium rounded text-white hover:border-white transition-colors"
              >
                <BookOpen className="mr-2 h-5 w-5" />
                了解数据集
              </Link>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded text-white hover:bg-white/10 transition-colors"
              >
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </a>
            </div>
          </div>
        </div>
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at top right, #ffffff, transparent 50%)' }}></div>
      </section>

      {/* Leaderboard Preview Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">榜单概览</h2>
              <p className="mt-1 text-gray-500 text-sm">各模型综合能力排名前五</p>
            </div>
            <Link to="/leaderboard" className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
              完整榜单 <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="bg-white shadow-sm border border-gray-200 overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">排名</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">模型名称</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-blue-600 uppercase tracking-wider">综合评分</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">代码生成</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">逻辑推理</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">创意设计</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {topModels.map((model, index) => (
                  <tr key={model.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link to={`/model/${model.id}`} className="text-sm font-semibold text-gray-900 hover:text-blue-600">
                        {model.name}
                      </Link>
                      <div className="text-xs text-gray-500 mt-0.5">{model.developer}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-bold text-blue-700">
                        {model.scores.overall}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{model.scores.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{model.scores.logic}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{model.scores.creativity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
