import { useState, useMemo } from 'react';
import { Plus, X, BarChart2 } from 'lucide-react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { useData } from '../../contexts/DataContext';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const COLORS = [
  { bg: 'rgba(30, 64, 175, 0.2)', border: 'rgba(30, 64, 175, 1)' }, // Blue
  { bg: 'rgba(16, 185, 129, 0.2)', border: 'rgba(16, 185, 129, 1)' }, // Emerald
  { bg: 'rgba(245, 158, 11, 0.2)', border: 'rgba(245, 158, 11, 1)' }, // Amber
  { bg: 'rgba(139, 92, 246, 0.2)', border: 'rgba(139, 92, 246, 1)' }, // Violet
  { bg: 'rgba(239, 68, 68, 0.2)', border: 'rgba(239, 68, 68, 1)' }, // Red
];

export default function Compare() {
  const { models } = useData();
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '2']);
  const [showSelector, setShowSelector] = useState(false);

  const toggleModel = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    } else {
      if (selectedIds.length < 5) {
        setSelectedIds([...selectedIds, id]);
      }
    }
    setShowSelector(false);
  };

  const selectedModels = useMemo(() => {
    return selectedIds.map(id => models.find(m => m.id === id)!).filter(Boolean);
  }, [selectedIds, models]);

  const chartData = {
    labels: ['代码生成', '逻辑推理', '创意设计', '游戏策划', 'Bug修复'],
    datasets: selectedModels.map((model, index) => ({
      label: model.name,
      data: [
        model.scores.code,
        model.scores.logic,
        model.scores.creativity,
        model.scores.design,
        model.scores.bugfix
      ],
      backgroundColor: COLORS[index % COLORS.length].bg,
      borderColor: COLORS[index % COLORS.length].border,
      borderWidth: 2,
      pointBackgroundColor: COLORS[index % COLORS.length].border,
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: COLORS[index % COLORS.length].border,
    }))
  };

  const chartOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(0, 0, 0, 0.1)' },
        grid: { color: 'rgba(0, 0, 0, 0.1)' },
        pointLabels: {
          font: { size: 14, family: "'Inter', sans-serif" },
          color: '#4b5563'
        },
        ticks: { min: 0, max: 100, stepSize: 20, display: false }
      }
    },
    plugins: {
      legend: { position: 'bottom' as const }
    },
    maintainAspectRatio: false,
  };

  const availableModels = models.filter(m => !selectedIds.includes(m.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">模型能力对比</h1>
        <p className="text-xl text-gray-500 max-w-3xl mx-auto">
          直观对比多个大模型在不同维度的能力差异，帮助您做出最佳选择。最多支持对比 5 个模型。
        </p>
      </div>

      {/* Selected Models Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h3 className="text-sm font-medium text-gray-500 mb-4">已选模型 ({selectedIds.length}/5)</h3>
        <div className="flex flex-wrap gap-3 items-center">
          {selectedModels.map((model, index) => (
            <div 
              key={model.id} 
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-gray-50"
            >
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length].border }}></div>
              <span className="font-medium text-gray-900 text-sm">{model.name}</span>
              <button 
                onClick={() => toggleModel(model.id)}
                className="ml-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          
          {selectedIds.length < 5 && (
            <div className="relative">
              <button 
                onClick={() => setShowSelector(!showSelector)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg border border-dashed border-gray-300 text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors text-sm font-medium"
              >
                <Plus className="h-4 w-4" /> 添加模型
              </button>
              
              {showSelector && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                  {availableModels.length > 0 ? (
                    availableModels.map(model => (
                      <button
                        key={model.id}
                        onClick={() => toggleModel(model.id)}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                      >
                        {model.name}
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-sm text-gray-500">没有更多可用模型</div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {selectedModels.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Radar Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 min-h-[500px] flex flex-col">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-blue-600" />
              多维度能力对比雷达图
            </h3>
            <div className="flex-1 relative">
              <Radar data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Detailed Data Table */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">详细分数对比</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">维度</th>
                    {selectedModels.map((model, index) => (
                      <th key={model.id} className="px-4 py-3 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length].border }}></div>
                          <span className="truncate max-w-[80px]" title={model.name}>{model.name}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {['code', 'logic', 'creativity', 'design', 'bugfix'].map((dimension) => {
                    const dimensionNames: Record<string, string> = {
                      code: '代码生成', logic: '逻辑推理', creativity: '创意设计', design: '游戏策划', bugfix: 'Bug修复'
                    };
                    
                    // Find the max value in this row to highlight it
                    const maxVal = Math.max(...selectedModels.map(m => m.scores[dimension as keyof typeof m.scores]));

                    return (
                      <tr key={dimension}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {dimensionNames[dimension]}
                        </td>
                        {selectedModels.map((model) => {
                          const score = model.scores[dimension as keyof typeof model.scores];
                          const isMax = score === maxVal;
                          return (
                            <td key={model.id} className="px-4 py-3 whitespace-nowrap text-sm">
                              <span className={isMax ? "font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded" : "text-gray-600"}>
                                {score}
                              </span>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart2 className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">未选择任何模型</h3>
          <p className="text-gray-500">请在上方选择至少一个模型进行对比分析</p>
        </div>
      )}
    </div>
  );
}
