import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Lock,
  Mail,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Loader2,
  Copy,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [errorCode, setErrorCode] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const { loginWithGoogle, login, isAdmin, authMode } = useAuth();
  const navigate = useNavigate();

  const currentDomain = typeof window !== 'undefined' ? window.location.hostname : '';

  React.useEffect(() => {
    if (isAdmin) {
      navigate('/admin');
    }
  }, [isAdmin, navigate]);

  const handleCopyDomain = async () => {
    if (!currentDomain) return;
    try {
      await navigator.clipboard.writeText(currentDomain);
      setCopiedDomain(true);
      setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // clipboard fallback ignored
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setErrorCode(undefined);
    setLoading(true);
    try {
      const res = await loginWithGoogle();
      if (!res.success) {
        setError(res.error || 'Google authentication failed.');
        setErrorCode(res.errorCode);
        return;
      }
      navigate('/admin');
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Google authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setErrorCode(undefined);
    setLoading(true);

    try {
      const res = await login(email, password);
      if (!res.success) {
        setError(res.error || 'Invalid credentials. Please verify your email and password.');
        return;
      }
      navigate('/admin');
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Invalid credentials. Please verify your email and password.');
    } finally {
      setLoading(false);
    }
  };

  const isUnauthorizedDomain =
    errorCode === 'auth/unauthorized-domain' ||
    error.toLowerCase().includes('unauthorized-domain') ||
    error.toLowerCase().includes('not yet authorized');

  return (
    <div className="min-h-screen pt-32 pb-24 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        <div className="mb-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Public Website
          </Link>
          <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700/80 flex items-center justify-center mx-auto text-cyan-400 mb-3">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-bold text-white font-['Outfit']">VP Creations Portal</h1>
          <p className="text-xs text-slate-400 mt-1">
            Owner Authentication for Live Cloud Updates
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-slate-900/75 border border-slate-800/80 backdrop-blur-xl shadow-2xl">
          {error && (
            <div className="p-3.5 mb-5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2.5 leading-relaxed">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {isUnauthorizedDomain && currentDomain && (
            <div className="p-4 mb-5 rounded-xl bg-slate-950 border border-slate-700/80 text-xs text-slate-300 space-y-3">
              <p className="font-semibold text-white">Authorize this domain to enable sign-in</p>
              <ol className="list-decimal list-inside space-y-1 text-slate-400 leading-relaxed">
                <li>Open Firebase Console for your project.</li>
                <li>Go to Authentication &rarr; Settings &rarr; Authorized domains.</li>
                <li>Click Add domain and paste the hostname below:</li>
              </ol>
              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800">
                <code className="text-[11px] font-mono text-cyan-300 truncate">{currentDomain}</code>
                <button
                  type="button"
                  onClick={handleCopyDomain}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-white text-[11px] font-medium shrink-0 cursor-pointer transition-colors"
                >
                  {copiedDomain ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a
                href="https://console.firebase.google.com/project/outstanding-crawler-3bpf3/authentication/settings"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
              >
                Open Firebase Auth Settings
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {authMode === 'firebase' ? (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Authorized Owner Account Required
                </div>
                <p className="text-slate-400">
                  Sign in with your authorized owner Google account to manage projects, services, and live website updates.
                </p>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 transition-colors flex items-center justify-center gap-2.5 text-sm disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Authenticating with Google...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81Z"
                      />
                    </svg>
                    <span>Sign In with Google</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-500 text-center">
                Updates published here sync in real time to every visitor worldwide.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-sky-400 focus:outline-none"
                    placeholder="Enter authorized email"
                    autoComplete="username"
                  />
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:border-sky-400 focus:outline-none"
                    placeholder="Enter password"
                    autoComplete="current-password"
                  />
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-50 cursor-pointer"
                >
                  {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
