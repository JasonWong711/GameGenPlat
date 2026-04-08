## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[Supabase客户端]
    C --> D[Supabase认证服务]
    C --> E[Supabase数据库]
    C --> F[Supabase存储服务]
    
    subgraph "前端层"
        B
    end
    
    subgraph "后端服务层(Supabase)"
        D
        E
        F
    end
```

## 2. 技术描述

- **前端**: React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**: vite-init
- **UI组件库**: Headless UI + Radix UI
- **数据可视化**: Chart.js + React Chart.js 2
- **后端服务**: Supabase (提供认证、PostgreSQL数据库、文件存储)
- **状态管理**: React Context + useReducer
- **路由**: React Router@6

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页，展示网站介绍和最新动态 |
| /leaderboard | 评测榜单页面，显示所有模型排名 |
| /model/:id | 模型详情页面，展示具体模型的详细评测数据 |
| /datasets | 数据集列表页面 |
| /dataset/:id | 数据集详情页面 |
| /compare | 模型对比工具页面 |
| /about | 关于我们页面，介绍评测方法和团队 |
| /login | 用户登录页面 |
| /register | 用户注册页面 |
| /profile | 用户个人中心 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    MODELS ||--o{ MODEL_SCORES : has
    MODELS ||--o{ MODEL_CATEGORIES : belongs_to
    DATASETS ||--o{ EVALUATION_RESULTS : contains
    USERS ||--o{ USER_FAVORITES : has
    MODELS ||--o{ USER_FAVORITES : favorited_by
    
    MODELS {
        uuid id PK
        string name
        string developer
        string description
        string model_type
        integer parameters
        date release_date
        boolean is_open_source
        string license
        string paper_url
        string code_url
        timestamp created_at
        timestamp updated_at
    }
    
    MODEL_SCORES {
        uuid id PK
        uuid model_id FK
        string evaluation_dimension
        decimal overall_score
        decimal code_generation_score
        decimal logical_reasoning_score
        decimal creativity_score
        decimal game_design_score
        decimal bug_fixing_score
        json detailed_metrics
        timestamp evaluation_date
    }
    
    DATASETS {
        uuid id PK
        string name
        string description
        integer size
        string category
        json content_preview
        string download_url
        boolean is_active
        timestamp created_at
    }
    
    EVALUATION_RESULTS {
        uuid id PK
        uuid model_id FK
        uuid dataset_id FK
        json test_results
        json generated_samples
        decimal accuracy_score
        json error_analysis
        timestamp evaluated_at
    }
    
    USERS {
        uuid id PK
        string email
        string password_hash
        string username
        string role
        boolean is_active
        timestamp created_at
        timestamp last_login
    }
    
    USER_FAVORITES {
        uuid id PK
        uuid user_id FK
        uuid model_id FK
        timestamp created_at
    }
```

### 4.2 数据定义语言

模型表 (models)
```sql
-- 创建模型表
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

-- 创建索引
CREATE INDEX idx_models_name ON models(name);
CREATE INDEX idx_models_developer ON models(developer);
CREATE INDEX idx_models_model_type ON models(model_type);
CREATE INDEX idx_models_release_date ON models(release_date DESC);
```

模型评分表 (model_scores)
```sql
-- 创建模型评分表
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

-- 创建索引
CREATE INDEX idx_model_scores_model_id ON model_scores(model_id);
CREATE INDEX idx_model_scores_evaluation_date ON model_scores(evaluation_date DESC);
CREATE INDEX idx_model_scores_overall ON model_scores(overall_score DESC);
```

数据集表 (datasets)
```sql
-- 创建数据集表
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

-- 创建索引
CREATE INDEX idx_datasets_category ON datasets(category);
CREATE INDEX idx_datasets_is_active ON datasets(is_active);
```

用户表 (users)
```sql
-- 创建用户表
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

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
```

用户收藏表 (user_favorites)
```sql
-- 创建用户收藏表
CREATE TABLE user_favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    model_id UUID REFERENCES models(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, model_id)
);

-- 创建索引
CREATE INDEX idx_user_favorites_user_id ON user_favorites(user_id);
CREATE INDEX idx_user_favorites_model_id ON user_favorites(model_id);
```

### 4.3 Supabase权限设置

```sql
-- 匿名用户权限（只读）
GRANT SELECT ON models TO anon;
GRANT SELECT ON model_scores TO anon;
GRANT SELECT ON datasets TO anon;

-- 认证用户权限（读写）
GRANT ALL PRIVILEGES ON models TO authenticated;
GRANT ALL PRIVILEGES ON model_scores TO authenticated;
GRANT ALL PRIVILEGES ON datasets TO authenticated;
GRANT ALL PRIVILEGES ON user_favorites TO authenticated;
GRANT ALL PRIVILEGES ON users TO authenticated;

-- RLS策略（行级安全）
-- 用户只能修改自己的收藏
CREATE POLICY "用户只能查看和管理自己的收藏" ON user_favorites
    FOR ALL USING (auth.uid() = user_id);

-- 用户只能修改自己的用户信息
CREATE POLICY "用户只能更新自己的资料" ON users
    FOR UPDATE USING (auth.uid() = id);
```

### 4.4 初始化数据

```sql
-- 插入示例模型数据
INSERT INTO models (name, developer, description, model_type, parameters, release_date, is_open_source, license) VALUES
('GPT-4 GameDev', 'OpenAI', '专为游戏开发优化的GPT-4变体', '大语言模型', 175000000000, '2023-12-01', false, '商业许可'),
('Claude-3-Game', 'Anthropic', '擅长游戏逻辑和代码生成的Claude模型', '大语言模型', 100000000000, '2024-02-01', false, '商业许可'),
('CodeLlama-34B-Game', 'Meta', '基于CodeLlama的游戏开发专用模型', '代码生成模型', 34000000000, '2023-10-15', true, 'LLAMA 2'),
('DeepSeek-Game-Coder', 'DeepSeek', '专注于游戏编程的中国大模型', '代码生成模型', 67000000000, '2024-01-20', true, 'MIT'),
('ChatGLM3-Game', '清华大学', '中文游戏开发理解能力强的模型', '大语言模型', 10000000000, '2023-11-01', true 'Apache 2.0');

-- 插入示例评分数据
INSERT INTO model_scores (model_id, evaluation_dimension, overall_score, code_generation_score, logical_reasoning_score, creativity_score, game_design_score, bug_fixing_score) VALUES
((SELECT id FROM models WHERE name = 'GPT-4 GameDev'), '综合评测', 88.5, 92.0, 85.0, 90.0, 87.0, 89.0),
((SELECT id FROM models WHERE name = 'Claude-3-Game'), '综合评测', 86.2, 88.0, 90.0, 85.0, 84.0, 86.0),
((SELECT id FROM models WHERE name = 'CodeLlama-34B-Game'), '综合评测', 82.1, 95.0, 78.0, 75.0, 80.0, 85.0),
((SELECT id FROM models WHERE name = 'DeepSeek-Game-Coder'), '综合评测', 84.7, 90.0, 82.0, 80.0, 83.0, 88.0),
((SELECT id FROM models WHERE name = 'ChatGLM3-Game'), '综合评测', 79.3, 82.0, 85.0, 78.0, 76.0, 80.0);

-- 插入示例数据集
INSERT INTO datasets (name, description, size, category, download_url) VALUES
('GameCode-1K', '1000个游戏代码片段的评测数据集', 1000, '代码生成', 'https://example.com/datasets/gamecode-1k'),
('GameLogic-500', '500个游戏逻辑推理测试题', 500, '逻辑推理', 'https://example.com/datasets/gamelogic-500'),
('GameDesign-300', '300个游戏创意设计案例', 300, '创意设计', 'https://example.com/datasets/gamedesign-300'),
('BugFix-200', '200个游戏bug修复场景', 200, '错误修复', 'https://example.com/datasets/bugfix-200');
```