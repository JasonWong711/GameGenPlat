import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Database, Download, FileText, ChevronRight, Edit2, Save, X } from 'lucide-react';
import { useData, Dataset } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';

export default function Datasets() {
  const { datasets, updateDataset } = useData();
  const { currentUser } = useAuth();
  const canEdit = currentUser?.role === 'admin' || currentUser?.role === 'super_admin';
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Dataset | null>(null);

  const startEdit = (dataset: Dataset) => {
    setEditingId(dataset.id);
    setEditData({ ...dataset });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData(null);
  };

  const saveEdit = (datasetId: string) => {
    if (editData) {
      updateDataset(datasetId, editData);
    }
    setEditingId(null);
    setEditData(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">评测数据集</h1>
        <p className="text-xl text-gray-500 max-w-3xl mx-auto">
          我们构建了覆盖游戏开发全生命周期的高质量评测数据集，确保模型能力的全面和客观评估。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {datasets.map((dataset) => {
          const isEditing = editingId === dataset.id;

          return (
            <div key={dataset.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col hover:shadow-md transition-shadow relative">
              {canEdit && !isEditing && (
                <button 
                  onClick={() => startEdit(dataset)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-blue-600"
                  title="编辑数据集"
                >
                  <Edit2 className="w-5 h-5" />
                </button>
              )}
              {canEdit && isEditing && (
                <div className="absolute top-4 right-4 flex gap-2">
                  <button onClick={() => saveEdit(dataset.id)} className="text-green-600 hover:text-green-800" title="保存"><Save className="w-5 h-5" /></button>
                  <button onClick={cancelEdit} className="text-gray-400 hover:text-gray-600" title="取消"><X className="w-5 h-5" /></button>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-800 rounded-lg flex items-center justify-center">
                    <Database className="h-6 w-6" />
                  </div>
                  <div>
                    {isEditing && editData ? (
                      <input 
                        type="text" 
                        className="text-xl font-bold text-gray-900 border-b border-gray-300 focus:outline-none focus:border-blue-500 mb-1" 
                        value={editData.name}
                        onChange={(e) => setEditData({...editData, name: e.target.value})}
                      />
                    ) : (
                      <h2 className="text-xl font-bold text-gray-900">{dataset.name}</h2>
                    )}
                    <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded mt-1">
                      {dataset.category}
                    </span>
                  </div>
                </div>
              </div>

              {isEditing && editData ? (
                <textarea
                  className="text-gray-600 mb-6 flex-1 w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
                  rows={3}
                  value={editData.description}
                  onChange={(e) => setEditData({...editData, description: e.target.value})}
                />
              ) : (
                <p className="text-gray-600 mb-6 flex-1">
                  {dataset.description}
                </p>
              )}

              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <div className="flex items-center text-sm text-gray-500 gap-4">
                  <span className="flex items-center gap-1">
                    <FileText className="h-4 w-4" /> 
                    {isEditing && editData ? (
                      <input 
                        type="number" 
                        className="w-16 border-b border-gray-300 focus:outline-none ml-1" 
                        value={editData.size}
                        onChange={(e) => setEditData({...editData, size: Number(e.target.value)})}
                      />
                    ) : (
                      dataset.size
                    )} 条
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link
                    to={`/dataset/${dataset.id}`}
                    className="text-blue-800 hover:text-blue-900 font-medium text-sm flex items-center gap-1"
                  >
                    查看详情 <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
