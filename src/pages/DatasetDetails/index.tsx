import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Database, Download, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

export default function DatasetDetails() {
  const { id } = useParams<{ id: string }>();
  const { datasets } = useData();
  
  const dataset = datasets.find(d => d.id === id) || datasets[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/datasets" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-800 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        返回数据集列表
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="p-6 md:p-8 border-b border-gray-100 bg-gradient-to-r from-blue-900 to-indigo-900 text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center">
                <Database className="h-8 w-8 text-blue-200" />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{dataset.name}</h1>
                <div className="flex items-center gap-3">
                  <span className="inline-block bg-blue-800 text-blue-100 text-sm px-3 py-1 rounded-full font-medium">
                    {dataset.category}
                  </span>
                  <span className="text-blue-200 text-sm flex items-center gap-1">
                    <FileText className="h-4 w-4" /> {dataset.size} 条数据
                  </span>
                </div>
              </div>
            </div>
            <button className="flex items-center gap-2 bg-white text-blue-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors w-full md:w-auto justify-center">
              <Download className="h-5 w-5" />
              下载数据集 ({dataset.format})
            </button>
          </div>
        </div>
        
        <div className="p-6 md:p-8 bg-gray-50">
          <h2 className="text-xl font-bold text-gray-900 mb-4">数据集简介</h2>
          <p className="text-gray-700 leading-relaxed text-lg mb-8">
            {dataset.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" /> 适用场景
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0"></span>
                  评估模型在特定游戏引擎（如Unity, Unreal）下的代码生成准确率
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0"></span>
                  测试模型对游戏设计模式（如ECS, 状态机）的理解程度
                </li>
              </ul>
            </div>
            <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-500" /> 注意事项
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0"></span>
                  仅供学术研究和评测使用，禁止用于商业训练
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0"></span>
                  评测时建议设置温度参数 (Temperature) 为 0.2-0.5 以获得稳定结果
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">数据样例</h2>
        </div>
        <div className="p-0">
          <pre className="p-6 overflow-x-auto bg-[#1e1e1e] text-[#d4d4d4] text-sm font-mono leading-relaxed">
{`{
  "id": "code_gen_001",
  "task_type": "script_generation",
  "engine": "Unity",
  "language": "C#",
  "prompt": "创建一个Unity C#脚本，实现一个基本的第三人称角色控制器。要求包含移动、跳跃和重力处理。使用CharacterController组件。包含适当的注释。",
  "reference_solution": "using UnityEngine;\\n\\n[RequireComponent(typeof(CharacterController))]\\npublic class ThirdPersonController : MonoBehaviour... (略)",
  "evaluation_criteria": [
    "是否正确引入并使用CharacterController",
    "是否正确计算并应用重力",
    "是否正确处理跳跃逻辑和地面检测"
  ]
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}