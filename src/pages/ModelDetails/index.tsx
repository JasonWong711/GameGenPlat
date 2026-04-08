import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, ShieldCheck, Cpu, Code2, Copy, Check } from 'lucide-react';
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
import { useState } from 'react';
import { useData } from '../../contexts/DataContext';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function ModelDetails() {
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  const { models } = useData();
  
  const baseModel = models.find(m => m.id === id) || models[0];

  // Extend with mock sample code and details for the view
  const model = {
    ...baseModel,
    description: baseModel.id === '1' ? '专为游戏开发优化的GPT-4变体，具备强大的代码生成、逻辑推理和游戏设计能力。' : '该模型在游戏生成领域表现出色，具备优秀的代码编写与逻辑推理能力。',
    release_date: '2023-12-01',
    license: baseModel.is_open_source ? 'MIT' : '商业许可',
    paper_url: '#',
    code_url: '#',
    sample_code: `class PlayerController extends MonoBehaviour {
  public float speed = 5.0f;
  public float jumpForce = 8.0f;
  private Rigidbody rb;
  private bool isGrounded;

  void Start() {
    rb = GetComponent<Rigidbody>();
  }

  void Update() {
    float moveHorizontal = Input.GetAxis("Horizontal");
    float moveVertical = Input.GetAxis("Vertical");

    Vector3 movement = new Vector3(moveHorizontal, 0.0f, moveVertical);
    rb.AddForce(movement * speed);

    if (Input.GetKeyDown(KeyCode.Space) && isGrounded) {
      rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);
      isGrounded = false;
    }
  }

  void OnCollisionEnter(Collision collision) {
    if (collision.gameObject.CompareTag("Ground")) {
      isGrounded = true;
    }
  }
}`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(model.sample_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const chartData = {
    labels: ['代码生成', '逻辑推理', '创意设计', '游戏策划', 'Bug修复'],
    datasets: [
      {
        label: model.name,
        data: [
          model.scores.code,
          model.scores.logic,
          model.scores.creativity,
          model.scores.design,
          model.scores.bugfix
        ],
        backgroundColor: 'rgba(30, 64, 175, 0.2)',
        borderColor: 'rgba(30, 64, 175, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(30, 64, 175, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(30, 64, 175, 1)'
      }
    ]
  };

  const chartOptions = {
    scales: {
      r: {
        angleLines: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        pointLabels: {
          font: {
            size: 14,
            family: "'Inter', sans-serif"
          },
          color: '#4b5563'
        },
        ticks: {
          min: 0,
          max: 100,
          stepSize: 20,
          display: false
        }
      }
    },
    plugins: {
      legend: {
        position: 'bottom' as const
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/leaderboard" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-800 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        返回榜单
      </Link>

      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center text-blue-800 font-bold text-3xl shadow-inner">
              {model.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                {model.name}
                <span className="text-sm font-normal px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  {model.type}
                </span>
              </h1>
              <p className="text-gray-500 mt-1 flex items-center gap-2">
                由 <span className="font-medium text-gray-900">{model.developer}</span> 开发
                <span className="text-gray-300">|</span>
                发布于 {model.release_date}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-sm text-gray-500 mb-1">综合评分</div>
            <div className="text-4xl font-black text-blue-800">{model.scores.overall}</div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <div className="text-sm text-gray-500 flex items-center gap-1 mb-1"><Cpu className="h-4 w-4" /> 参数量</div>
            <div className="font-semibold text-gray-900">{model.parameters}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500 flex items-center gap-1 mb-1"><ShieldCheck className="h-4 w-4" /> 开源状态</div>
            <div className="font-semibold text-gray-900">{model.is_open_source ? '开源' : '闭源'}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500 flex items-center gap-1 mb-1"><Code2 className="h-4 w-4" /> 许可证</div>
            <div className="font-semibold text-gray-900">{model.license}</div>
          </div>
          <div className="flex gap-3 items-center h-full">
            <a href={model.paper_url} className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
              查看论文 <ExternalLink className="h-3 w-3" />
            </a>
            <a href={model.code_url} className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center gap-1">
              项目代码 <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Radar Chart & Description */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">能力雷达图</h2>
            <div className="aspect-square w-full max-w-[300px] mx-auto">
              <Radar data={chartData} options={chartOptions} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">模型简介</h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              {model.description}
            </p>
          </div>
        </div>

        {/* Right Column: Detailed Scores & Code Sample */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">各维度评分详情</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: '代码生成', score: model.scores.code, desc: '评估生成游戏脚本、着色器和工具代码的能力' },
                { label: '逻辑推理', score: model.scores.logic, desc: '评估处理复杂游戏规则、状态机和AI逻辑的能力' },
                { label: '创意设计', score: model.scores.creativity, desc: '评估生成关卡设计、角色背景和剧情对话的能力' },
                { label: '游戏策划', score: model.scores.design, desc: '评估系统设计、数值平衡和经济系统构建的能力' },
                { label: 'Bug修复', score: model.scores.bugfix, desc: '评估识别和修复游戏代码中错误的能力' },
              ].map((item) => (
                <div key={item.label} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-900">{item.label}</span>
                    <span className="text-blue-700 font-bold">{item.score}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${item.score}%` }}></div>
                  </div>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">评测代码样例 (C# / Unity)</h2>
              <button
                onClick={handleCopy}
                className="text-gray-500 hover:text-gray-700 p-1.5 rounded-md hover:bg-gray-200 transition-colors"
                title="复制代码"
              >
                {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
            <div className="p-0">
              <pre className="p-6 overflow-x-auto bg-[#1e1e1e] text-[#d4d4d4] text-sm font-mono leading-relaxed">
                <code>{model.sample_code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
