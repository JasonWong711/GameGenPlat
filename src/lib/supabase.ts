import { createClient } from '@supabase/supabase-js';

// 获取环境变量，您需要在项目根目录创建 .env 文件并填入这两个值
// 如果未配置，使用占位符以防止应用崩溃，并在运行时进行检查
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  return !!import.meta.env.VITE_SUPABASE_URL && !!import.meta.env.VITE_SUPABASE_ANON_KEY;
};
