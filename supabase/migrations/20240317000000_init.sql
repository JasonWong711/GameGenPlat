-- Create models table
CREATE TABLE models (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    developer VARCHAR(255) NOT NULL,
    description TEXT,
    model_type VARCHAR(100) NOT NULL,
    parameters BIGINT,
    release_date DATE,
    is_open_source BOOLEAN DEFAULT false,
    license VARCHAR(100),
    paper_url VARCHAR(500),
    code_url VARCHAR(500),
    logo_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_models_name ON models(name);
CREATE INDEX idx_models_developer ON models(developer);
CREATE INDEX idx_models_model_type ON models(model_type);
CREATE INDEX idx_models_release_date ON models(release_date DESC);

-- Create model_scores table
CREATE TABLE model_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_id UUID REFERENCES models(id) ON DELETE CASCADE,
    evaluation_dimension VARCHAR(100) NOT NULL,
    overall_score DECIMAL(5,2) CHECK (overall_score >= 0 AND overall_score <= 100),
    code_generation_score DECIMAL(5,2) CHECK (code_generation_score >= 0 AND code_generation_score <= 100),
    logical_reasoning_score DECIMAL(5,2) CHECK (logical_reasoning_score >= 0 AND logical_reasoning_score <= 100),
    creativity_score DECIMAL(5,2) CHECK (creativity_score >= 0 AND creativity_score <= 100),
    game_design_score DECIMAL(5,2) CHECK (game_design_score >= 0 AND game_design_score <= 100),
    bug_fixing_score DECIMAL(5,2) CHECK (bug_fixing_score >= 0 AND bug_fixing_score <= 100),
    detailed_metrics JSONB,
    evaluation_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_model_scores_model_id ON model_scores(model_id);
CREATE INDEX idx_model_scores_evaluation_date ON model_scores(evaluation_date DESC);
CREATE INDEX idx_model_scores_overall ON model_scores(overall_score DESC);

-- Create datasets table
CREATE TABLE datasets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    size INTEGER,
    category VARCHAR(100),
    content_preview JSONB,
    download_url VARCHAR(500),
    file_path VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_datasets_category ON datasets(category);
CREATE INDEX idx_datasets_is_active ON datasets(is_active);

-- Create users table (optional, normally Supabase Auth handles this, but following tech arch)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);

-- Create user_favorites table
CREATE TABLE user_favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    model_id UUID REFERENCES models(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, model_id)
);

CREATE INDEX idx_user_favorites_user_id ON user_favorites(user_id);
CREATE INDEX idx_user_favorites_model_id ON user_favorites(model_id);

-- Permissions
GRANT SELECT ON models TO anon;
GRANT SELECT ON model_scores TO anon;
GRANT SELECT ON datasets TO anon;

GRANT ALL PRIVILEGES ON models TO authenticated;
GRANT ALL PRIVILEGES ON model_scores TO authenticated;
GRANT ALL PRIVILEGES ON datasets TO authenticated;
GRANT ALL PRIVILEGES ON user_favorites TO authenticated;
GRANT ALL PRIVILEGES ON users TO authenticated;

-- RLS
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "用户只能查看和管理自己的收藏" ON user_favorites
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "用户只能更新自己的资料" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Init Data
INSERT INTO models (id, name, developer, description, model_type, parameters, release_date, is_open_source, license) VALUES
('11111111-1111-1111-1111-111111111111', 'GPT-4 GameDev', 'OpenAI', '专为游戏开发优化的GPT-4变体', '大语言模型', 175000000000, '2023-12-01', false, '商业许可'),
('22222222-2222-2222-2222-222222222222', 'Claude-3-Game', 'Anthropic', '擅长游戏逻辑和代码生成的Claude模型', '大语言模型', 100000000000, '2024-02-01', false, '商业许可'),
('33333333-3333-3333-3333-333333333333', 'CodeLlama-34B-Game', 'Meta', '基于CodeLlama的游戏开发专用模型', '代码生成模型', 34000000000, '2023-10-15', true, 'LLAMA 2'),
('44444444-4444-4444-4444-444444444444', 'DeepSeek-Game-Coder', 'DeepSeek', '专注于游戏编程的中国大模型', '代码生成模型', 67000000000, '2024-01-20', true, 'MIT'),
('55555555-5555-5555-5555-555555555555', 'ChatGLM3-Game', '清华大学', '中文游戏开发理解能力强的模型', '大语言模型', 10000000000, '2023-11-01', true, 'Apache 2.0');

INSERT INTO model_scores (model_id, evaluation_dimension, overall_score, code_generation_score, logical_reasoning_score, creativity_score, game_design_score, bug_fixing_score) VALUES
('11111111-1111-1111-1111-111111111111', '综合评测', 88.5, 92.0, 85.0, 90.0, 87.0, 89.0),
('22222222-2222-2222-2222-222222222222', '综合评测', 86.2, 88.0, 90.0, 85.0, 84.0, 86.0),
('33333333-3333-3333-3333-333333333333', '综合评测', 82.1, 95.0, 78.0, 75.0, 80.0, 85.0),
('44444444-4444-4444-4444-444444444444', '综合评测', 84.7, 90.0, 82.0, 80.0, 83.0, 88.0),
('55555555-5555-5555-5555-555555555555', '综合评测', 79.3, 82.0, 85.0, 78.0, 76.0, 80.0);

INSERT INTO datasets (name, description, size, category, download_url) VALUES
('GameCode-1K', '1000个游戏代码片段的评测数据集', 1000, '代码生成', 'https://example.com/datasets/gamecode-1k'),
('GameLogic-500', '500个游戏逻辑推理测试题', 500, '逻辑推理', 'https://example.com/datasets/gamelogic-500'),
('GameDesign-300', '300个游戏创意设计案例', 300, '创意设计', 'https://example.com/datasets/gamedesign-300'),
('BugFix-200', '200个游戏bug修复场景', 200, '错误修复', 'https://example.com/datasets/bugfix-200');
