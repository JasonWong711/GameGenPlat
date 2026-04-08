import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, ChevronDown, ChevronUp, Edit2, Save, X } from 'lucide-react';
import { useData, Model, ModelScore } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';

type SortConfig = { key: string; direction: 'asc' | 'desc' };

export default function Leaderboard() {
  const { models, updateModelScore } = useData();
  const { currentUser } = useAuth();
  const canEdit = currentUser?.role === 'admin' || currentUser?.role === 'super_admin';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [openSourceFilter, setOpenSourceFilter] = useState<string>('all');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'scores.overall', direction: 'desc' });

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editScores, setEditScores] = useState<ModelScore | null>(null);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedModels = useMemo(() => {
    return models.filter((model) => {
      const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            model.developer.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || model.type === typeFilter;
      const matchesOpenSource = openSourceFilter === 'all' || 
                                (openSourceFilter === 'open' ? model.is_open_source : !model.is_open_source);
      return matchesSearch && matchesType && matchesOpenSource;
    }).sort((a, b) => {
      const getKeyValue = (obj: any, path: string) => {
        return path.split('.').reduce((acc, part) => acc && acc[part], obj);
      };
      
      const aValue = getKeyValue(a, sortConfig.key);
      const bValue = getKeyValue(b, sortConfig.key);
      
      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [models, searchTerm, typeFilter, openSourceFilter, sortConfig]);

  const renderSortIcon = (key: string) => {
    if (sortConfig.key !== key) return <ArrowUpDown className="ml-1 h-4 w-4 text-gray-400" />;
    return sortConfig.direction === 'asc' ? 
      <ChevronUp className="ml-1 h-4 w-4 text-blue-600" /> : 
      <ChevronDown className="ml-1 h-4 w-4 text-blue-600" />;
  };

  const startEdit = (model: Model) => {
    setEditingId(model.id);
    setEditScores({ ...model.scores });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditScores(null);
  };

  const saveEdit = (modelId: string) => {
    if (editScores) {
      // Recalculate overall
      const { code, logic, creativity, design, bugfix } = editScores;
      const overall = Number(((code + logic + creativity + design + bugfix) / 5).toFixed(1));
      updateModelScore(modelId, { ...editScores, overall });
    }
    setEditingId(null);
    setEditScores(null);
  };

  const handleScoreChange = (field: keyof ModelScore, value: string) => {
    if (editScores) {
      setEditScores({ ...editScores, [field]: Number(value) });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5" /> 筛选条件
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">搜索模型</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索名称或开发者..."
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">模型类型</label>
              <select
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">全部类型</option>
                <option value="大语言模型">大语言模型</option>
                <option value="代码生成模型">代码生成模型</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">开源状态</label>
              <select
                className="w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={openSourceFilter}
                onChange={(e) => setOpenSourceFilter(e.target.value)}
              >
                <option value="all">全部</option>
                <option value="open">开源</option>
                <option value="closed">闭源</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Table */}
      <div className="flex-1 overflow-hidden">
        <div className="mb-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">评测榜单</h1>
          <p className="text-sm text-gray-500">共 {filteredAndSortedModels.length} 个模型</p>
        </div>
        
        <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('name')}>
                  <div className="flex items-center">模型名称 {renderSortIcon('name')}</div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('scores.overall')}>
                  <div className="flex items-center text-blue-600 font-bold">综合评分 {renderSortIcon('scores.overall')}</div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('scores.code')}>
                  <div className="flex items-center">代码生成 {renderSortIcon('scores.code')}</div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('scores.logic')}>
                  <div className="flex items-center">逻辑推理 {renderSortIcon('scores.logic')}</div>
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('scores.creativity')}>
                  <div className="flex items-center">创意设计 {renderSortIcon('scores.creativity')}</div>
                </th>
                {canEdit && (
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    操作
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedModels.map((model, index) => {
                const isEditing = editingId === model.id;
                
                return (
                  <tr key={model.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center text-blue-800 font-bold">
                          #{index + 1}
                        </div>
                        <div className="ml-4">
                          <Link to={`/model/${model.id}`} className="text-sm font-medium text-gray-900 hover:text-blue-600">
                            {model.name}
                          </Link>
                          <div className="text-sm text-gray-500">{model.developer}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {isEditing ? (
                          <span className="text-xs text-gray-500 italic">自动计算</span>
                        ) : (
                          model.scores.overall
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {isEditing && editScores ? (
                        <input type="number" className="w-16 p-1 border rounded" value={editScores.code} onChange={(e) => handleScoreChange('code', e.target.value)} />
                      ) : (
                        model.scores.code
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {isEditing && editScores ? (
                        <input type="number" className="w-16 p-1 border rounded" value={editScores.logic} onChange={(e) => handleScoreChange('logic', e.target.value)} />
                      ) : (
                        model.scores.logic
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {isEditing && editScores ? (
                        <input type="number" className="w-16 p-1 border rounded" value={editScores.creativity} onChange={(e) => handleScoreChange('creativity', e.target.value)} />
                      ) : (
                        model.scores.creativity
                      )}
                    </td>
                    {canEdit && (
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => saveEdit(model.id)} className="text-green-600 hover:text-green-900" title="保存"><Save className="w-4 h-4" /></button>
                            <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-600" title="取消"><X className="w-4 h-4" /></button>
                          </div>
                        ) : (
                          <button onClick={() => startEdit(model)} className="text-blue-600 hover:text-blue-900" title="编辑数据">
                            <Edit2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredAndSortedModels.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              没有找到匹配的模型
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
