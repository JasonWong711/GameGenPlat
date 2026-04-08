import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import type { User as SupabaseUser } from '@supabase/supabase-js';

export type Role = 'user' | 'admin' | 'super_admin';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
}

interface AuthContextType {
    currentUser: User | null;
    users: User[];
    loginWithEmail: (email: string) => Promise<{ error: Error | null }>;
    verifyOtp: (email: string, token: string) => Promise<{ error: Error | null }>;
    loginWithGithub: () => Promise<{ error: Error | null }>;
    logout: () => Promise<void>;
    updateUserRole: (userId: string, newRole: Role) => Promise<void>;
    loading: boolean;
  }

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // 初始化时检查当前会话
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await loadUserProfile(session.user);
      }
      setLoading(false);
    };

    checkSession();

    // 监听认证状态变化
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await loadUserProfile(session.user);
      } else {
        setCurrentUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  // 当用户是管理员时，加载所有用户列表
  useEffect(() => {
    if (currentUser?.role === 'super_admin') {
      loadAllUsers();
    }
  }, [currentUser?.role]);

  const loadUserProfile = async (supabaseUser: SupabaseUser) => {
    // 尝试从我们的自定义 users 表中获取用户资料
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', supabaseUser.email)
      .single();

    if (data) {
      setCurrentUser({
        id: data.id,
        name: data.username || supabaseUser.email?.split('@')[0] || 'User',
        email: data.email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.email}`,
        role: data.role as Role
      });
    } else {
      // 检查 supabase.auth.user 的 metadata，这通常是 OAuth 登录时提供的
      const email = supabaseUser.email || supabaseUser.user_metadata?.email || '';
      const name = supabaseUser.user_metadata?.full_name || supabaseUser.user_metadata?.user_name || email.split('@')[0] || 'User';
      const avatarUrl = supabaseUser.user_metadata?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`;

      setCurrentUser({
          id: supabaseUser.id,
          name: name,
          email: email,
          avatar: avatarUrl,
          role: 'user'
       });
    }
  };

  const loadAllUsers = async () => {
    const { data, error } = await supabase.from('users').select('*');
    if (data) {
      const formattedUsers = data.map(u => ({
        id: u.id,
        name: u.username,
        email: u.email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.email}`,
        role: u.role as Role
      }));
      setUsers(formattedUsers);
    }
  };

  // 发送邮箱验证码 (OTP)
  const loginWithEmail = async (email: string) => {
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true, // 允许新用户注册
      },
    });
    
    // 如果是因为超出速率限制，我们可以返回一个更友好的中文提示
    if (error && error.message.includes('rate limit')) {
      return { error: new Error('验证码发送过于频繁，请等待 1 小时后重试，或联系管理员关闭限制。') };
    }
    
    return { error };
  };

  // 验证填写的 OTP
  const verifyOtp = async (email: string, token: string) => {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    });
    return { error };
  };

  // 使用 Github SSO 登录 (作为 Feishu 的替代，因为 Supabase 原生支持 Github)
  const loginWithGithub = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: window.location.origin,
      },
    });
    return { error };
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
  };

  const updateUserRole = async (userId: string, newRole: Role) => {
    // 更新数据库
    const { error } = await supabase
      .from('users')
      .update({ role: newRole })
      .eq('id', userId);

    if (!error) {
      // 更新本地状态
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      if (currentUser?.id === userId) {
        setCurrentUser(prev => prev ? { ...prev, role: newRole } : null);
      }
    } else {
      console.error("Failed to update role:", error);
      alert("更新权限失败，请检查是否配置了 Supabase 并且有权限修改表。");
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, users, loginWithEmail, verifyOtp, loginWithGithub, logout, updateUserRole, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
