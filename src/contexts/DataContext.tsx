import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ModelScore {
  overall: number;
  code: number;
  logic: number;
  creativity: number;
  design: number;
  bugfix: number;
}

export interface Model {
  id: string;
  name: string;
  developer: string;
  type: string;
  is_open_source: boolean;
  parameters: string;
  scores: ModelScore;
}

export interface Dataset {
  id: string;
  name: string;
  description: string;
  size: number;
  category: string;
  format: string;
}

const INITIAL_MODELS: Model[] = [
  { id: '1', name: 'GPT-4 GameDev', developer: 'OpenAI', type: '大语言模型', is_open_source: false, parameters: '175B', scores: { overall: 88.5, code: 92.0, logic: 85.0, creativity: 90.0, design: 87.0, bugfix: 89.0 } },
  { id: '2', name: 'Claude-3-Game', developer: 'Anthropic', type: '大语言模型', is_open_source: false, parameters: '100B', scores: { overall: 86.2, code: 88.0, logic: 90.0, creativity: 85.0, design: 84.0, bugfix: 86.0 } },
  { id: '3', name: 'DeepSeek-Game-Coder', developer: 'DeepSeek', type: '代码生成模型', is_open_source: true, parameters: '67B', scores: { overall: 84.7, code: 90.0, logic: 82.0, creativity: 80.0, design: 83.0, bugfix: 88.0 } },
  { id: '4', name: 'CodeLlama-34B-Game', developer: 'Meta', type: '代码生成模型', is_open_source: true, parameters: '34B', scores: { overall: 82.1, code: 95.0, logic: 78.0, creativity: 75.0, design: 80.0, bugfix: 85.0 } },
  { id: '5', name: 'ChatGLM3-Game', developer: '清华大学', type: '大语言模型', is_open_source: true, parameters: '10B', scores: { overall: 79.3, code: 82.0, logic: 85.0, creativity: 78.0, design: 76.0, bugfix: 80.0 } },
];

const INITIAL_DATASETS: Dataset[] = [
  { id: '1', name: 'GameCode-1K', description: '包含1000个高质量游戏核心机制的代码片段，覆盖C#、C++、Python等多种语言。', size: 1000, category: '代码生成', format: 'JSONL' },
  { id: '2', name: 'GameLogic-500', description: '500个复杂游戏状态机和AI行为逻辑的推理测试题。', size: 500, category: '逻辑推理', format: 'JSON' },
  { id: '3', name: 'GameDesign-300', description: '300个游戏创意设计案例，包括关卡设计和世界观构建。', size: 300, category: '创意设计', format: 'Markdown' },
  { id: '4', name: 'BugFix-200', description: '200个真实的Unity和Unreal引擎游戏开发bug修复场景。', size: 200, category: '错误修复', format: 'JSONL' },
];

interface DataContextType {
  models: Model[];
  datasets: Dataset[];
  updateModelScore: (modelId: string, newScores: ModelScore) => void;
  updateDataset: (datasetId: string, updatedDataset: Dataset) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [models, setModels] = useState<Model[]>(INITIAL_MODELS);
  const [datasets, setDatasets] = useState<Dataset[]>(INITIAL_DATASETS);

  const updateModelScore = (modelId: string, newScores: ModelScore) => {
    setModels(prev => prev.map(m => m.id === modelId ? { ...m, scores: newScores } : m));
  };

  const updateDataset = (datasetId: string, updatedDataset: Dataset) => {
    setDatasets(prev => prev.map(d => d.id === datasetId ? updatedDataset : d));
  };

  return (
    <DataContext.Provider value={{ models, datasets, updateModelScore, updateDataset }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
