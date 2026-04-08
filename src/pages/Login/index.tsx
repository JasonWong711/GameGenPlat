import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Github, Mail, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { loginWithGithub, loginWithEmail, verifyOtp } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [mode, setMode] = useState<'github' | 'email'>('github');

  const handleGithubLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const { error } = await loginWithGithub();
      if (error) throw error;
    } catch (err: any) {
      setError(err.message || '登录启动失败，请检查配置');
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setEmailLoading(true);
    setError('');

    try {
      const { error } = await loginWithEmail(email);
      if (error) throw error;
      setEmailSent(true);
    } catch (err: any) {
      setError(err.message || '发送验证码失败，请稍后重试');
    } finally {
      setEmailLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !otp) return;

    setVerifyLoading(true);
    setError('');

    try {
      const { error } = await verifyOtp(email, otp);
      if (error) throw error;
      navigate('/');
    } catch (err: any) {
      setError('验证码错误或已过期，请重试');
    } finally {
      setVerifyLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">欢迎登录</h2>
          <p className="mt-2 text-sm text-gray-500">选择您喜欢的登录方式</p>
        </div>

        <div className="mt-8 space-y-4">
          {error && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {mode === 'github' && (
            <>
              <button
                onClick={handleGithubLogin}
                disabled={loading}
                className={`w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#24292e] hover:bg-[#1b1f23] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#24292e] transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                <Github className="w-5 h-5" />
                {loading ? '正在跳转...' : 'GitHub SSO 登录'}
              </button>
              
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">或者</span>
                </div>
              </div>

              <button
                onClick={() => setMode('email')}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <Mail className="w-5 h-5" />
                使用邮箱免密登录
              </button>
            </>
          )}

          {mode === 'email' && (
            <>
              {emailSent ? (
                <div className="space-y-6">
                  <div className="rounded-md bg-green-50 p-4">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <CheckCircle2 className="h-5 w-5 text-green-400" />
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-green-800">验证码已发送</h3>
                        <div className="mt-2 text-sm text-green-700">
                          <p>包含 6 位验证码的邮件已发送至 {email}。</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div>
                      <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-1">请输入验证码</label>
                      <input
                        id="otp"
                        name="otp"
                        type="text"
                        required
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-center tracking-widest font-mono text-lg"
                        placeholder="000000"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={verifyLoading || otp.length !== 6}
                      className={`w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${(verifyLoading || otp.length !== 6) ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                      {verifyLoading ? '验证中...' : '验证并登录'}
                    </button>
                    <div className="flex justify-between mt-4">
                      <button
                        type="button"
                        onClick={handleEmailLogin}
                        disabled={emailLoading}
                        className="text-sm font-medium text-blue-600 hover:text-blue-500"
                      >
                        重新发送
                      </button>
                      <button
                        type="button"
                        onClick={() => { setEmailSent(false); setOtp(''); }}
                        className="text-sm font-medium text-gray-500 hover:text-gray-900"
                      >
                        更换邮箱
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <form onSubmit={handleEmailLogin} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">邮箱地址</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="name@example.com"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={emailLoading}
                    className={`w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${emailLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {emailLoading ? '发送中...' : '发送验证码'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('github')}
                    className="w-full text-center text-sm text-gray-500 hover:text-gray-900"
                  >
                    返回 GitHub 登录
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}