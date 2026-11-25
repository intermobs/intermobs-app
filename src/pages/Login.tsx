
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  Orbit,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';

import { supabase } from '../lib/supabase';

export default function Login() {
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // UI states
  const [showPass, setShowPass] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Loading states
  const [isLoading, setIsLoading] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  // Feedback states
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();

  // Clear previous messages
  const clearMessages = () => {
    setError('');
    setSuccessMessage('');
  };

  // LOGIN
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    clearMessages();

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setError('Please enter your email address and password.');
      return;
    }

    setIsLoading(true);

    try {
      const { data, error: authError } =
        await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

      if (authError) throw authError;

      if (data.user) {
        navigate('/dashboard', { replace: true });
      } else {
        setError('Unable to complete login. Please try again.');
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Login failed. Please check your credentials.';

      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handlePasswordReset = async () => {
    clearMessages();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError('Please enter your email address to receive a recovery link.');
      return;
    }

    setIsResetting(true);

    try {
      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(trimmedEmail, {
          redirectTo: `${window.location.origin}/reset-password`,
        });

      if (resetError) throw resetError;

      setSuccessMessage(
        'If an account exists for this email, a password recovery link will be sent. Please check your inbox and spam folder.'
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to send the recovery link. Please try again.';

      setError(message);
    } finally {
      setIsResetting(false);
    }
  };

  // SWITCH TO FORGOT PASSWORD
  const openForgotPassword = () => {
    clearMessages();
    setShowForgotPassword(true);
  };

  // RETURN TO LOGIN
  const backToLogin = () => {
    clearMessages();
    setShowForgotPassword(false);
  };

  return (
    <div className="relative flex min-h-screen w-screen items-center justify-center overflow-hidden bg-[#05070d] px-4 py-10 text-white">

      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 0%, rgba(5,7,13,0.45) 55%, #05070d 100%)',
          }}
        />

        <div className="absolute left-[15%] top-[25%] h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />

        <div className="absolute right-[18%] top-[30%] h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400 shadow-[0_0_20px_#a78bfa]" />

        <div className="absolute bottom-[22%] left-[25%] h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 shadow-[0_0_20px_#60a5fa]" />

      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 w-full max-w-[420px]">

        {/* BRANDING */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-3"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">

            <Orbit size={23} className="text-cyan-300" />

            <div className="absolute inset-0 rounded-xl bg-cyan-400/10 blur-xl" />

          </div>

          <div>
            <div className="text-xl font-bold tracking-tight">
              Inter<span className="text-cyan-400">mobs</span>
            </div>

            <div className="text-[9px] uppercase tracking-[0.3em] text-slate-500">
              Digital Culture
            </div>
          </div>
        </Link>

        {/* LOGIN CARD */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 shadow-2xl backdrop-blur-2xl sm:p-8">

          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative">

            {/* HEADING */}
            <div className="mb-8 text-center">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">

                <Sparkles size={25} className="text-cyan-300" />

              </div>

              <h2 className="text-2xl font-bold tracking-tight text-white">
                {showForgotPassword
                  ? 'Reset your password'
                  : 'Welcome back'}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {showForgotPassword
                  ? 'Enter your email and we will send you a recovery link.'
                  : 'Sign in to continue to the EFA Safety & Security Portal.'}
              </p>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-center text-sm font-medium text-red-300"
              >
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}
            {successMessage && (
              <div
                role="status"
                className="mb-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-center text-sm font-medium text-emerald-300"
              >
                {successMessage}
              </div>
            )}

            {/* FORGOT PASSWORD FORM */}
            {showForgotPassword ? (

              <div className="space-y-4">

                <div className="relative">

                  <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-500" />

                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    required
                    autoComplete="email"
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearMessages();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        void handlePasswordReset();
                      }
                    }}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-cyan-400/10"
                  />

                </div>

                <button
                  type="button"
                  onClick={handlePasswordReset}
                  disabled={isResetting || !email.trim()}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-semibold text-black shadow-lg transition duration-300 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isResetting ? (
                    'Sending recovery link...'
                  ) : (
                    <>
                      <Mail size={19} />
                      <span>Send recovery link</span>
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={backToLogin}
                  disabled={isResetting}
                  className="flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-slate-400 transition hover:text-cyan-300"
                >
                  <ArrowLeft size={16} />
                  Back to login
                </button>

              </div>

            ) : (

              /* NORMAL LOGIN FORM */
              <form onSubmit={handleSubmit} className="space-y-4">

                {/* EMAIL */}
                <div className="relative">

                  <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-500" />

                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    required
                    autoComplete="email"
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearMessages();
                    }}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-cyan-400/10"
                  />

                </div>

                {/* PASSWORD */}
                <div className="relative">

                  <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-500" />

                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    required
                    autoComplete="current-password"
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearMessages();
                    }}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/40 focus:bg-white/[0.06] focus:ring-2 focus:ring-cyan-400/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-0 top-0 flex h-full items-center px-4 text-slate-500 transition hover:text-slate-200"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>

                </div>

                {/* FORGOT PASSWORD */}
                <div className="flex items-center justify-end">

                  <button
                    type="button"
                    onClick={openForgotPassword}
                    className="text-sm font-medium text-cyan-400 transition hover:text-cyan-300 hover:underline"
                  >
                    Forgot password?
                  </button>

                </div>

                {/* LOGIN BUTTON */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 font-semibold text-black shadow-lg transition duration-300 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? (
                    'Signing in...'
                  ) : (
                    <>
                      <LogIn size={19} />
                      <span>Sign In</span>
                      <span className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </>
                  )}
                </button>

              </form>
            )}

            {/* DIVIDER */}
            <div className="my-7 flex items-center gap-3">

              <div className="h-px flex-1 bg-white/[0.07]" />

              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-600">
                Intermobs
              </span>

              <div className="h-px flex-1 bg-white/[0.07]" />

            </div>

            {/* REGISTER LINK */}
            {!showForgotPassword && (
              <div className="text-center text-sm">

                <p className="text-slate-500">
                  Don't have an account?{' '}

                  <Link
                    to="/register"
                    className="font-semibold text-cyan-400 transition hover:text-cyan-300 hover:underline"
                  >
                    Create one
                  </Link>
                </p>

              </div>
            )}

          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-6 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-slate-700">

          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

          Powering the Future of Digital Culture

        </div>

      </div>
    </div>
  );
}
