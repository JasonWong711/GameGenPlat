import { Users, Target, Shield, Mail } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">关于 GameGenEval</h1>
        <p className="text-xl text-gray-500 max-w-3xl mx-auto">
          致力于构建最客观、全面、专业的大模型游戏生成能力评测体系。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">我们的使命</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            随着大语言模型和生成式AI的快速发展，越来越多的模型开始展现出在游戏开发领域的潜力。然而，目前市面上缺乏一个专门针对游戏生成场景的标准化评测平台。
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            GameGenEval 应运而生。我们的使命是建立一套科学的评测基准，帮助开发者和研究人员准确评估不同AI模型在代码生成、逻辑推理、创意设计等游戏开发核心环节的表现，推动AI辅助游戏开发技术的进步。
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 flex flex-col justify-center">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">客观中立</h3>
                <p className="text-gray-600">采用自动评测与专家评审相结合的方法，确保评测结果的公正性和准确性。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                <Shield className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">开源透明</h3>
                <p className="text-gray-600">评测数据集、评测脚本和详细指标全部开源，接受社区监督与贡献。</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center flex-shrink-0">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">社区驱动</h3>
                <p className="text-gray-600">鼓励游戏开发者和AI研究者共同参与，持续完善评测体系和数据集。</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12 text-center">
        <Mail className="h-12 w-12 text-blue-600 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-gray-900 mb-4">联系我们</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          如果您有新的模型希望加入评测，或者对我们的评测体系有任何建议，欢迎随时与我们取得联系。
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="mailto:contact@gamegeneval.org" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-800 hover:bg-blue-900 transition-colors">
            发送邮件
          </a>
          <a href="#" className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            提交 Issue
          </a>
        </div>
      </div>
    </div>
  );
}
