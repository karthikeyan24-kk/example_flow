import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Droplet, 
  Mail, 
  Lock, 
  ArrowRight, 
  UserX, 
  Bot, 
  Users 
} from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('educator@school.edu');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email);
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex bg-[#FCF8FA] dark:bg-[#121214] text-[#1B1B1D] dark:text-slate-100 antialiased selection:bg-indigo-500 selection:text-white">
      {/* Left Side: Visual Branding & Value Proposition (Hidden on Mobile) */}
      <div className="hidden lg:flex w-1/2 bg-[#0F172A] flex-col justify-between p-12 relative overflow-hidden text-white">
        {/* Subtle decorative glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-purple-500/20 blur-3xl pointer-events-none"></div>

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg">
            <Droplet className="w-5 h-5 fill-current" />
          </div>
          <span className="font-bold text-2xl tracking-tight">AttendFlow</span>
        </div>

        {/* Hero Value Prop */}
        <div className="relative z-10 max-w-lg mx-auto w-full my-auto py-12">
          <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight leading-tight mb-4 text-white">
            Attendance in.<br />
            <span className="text-indigo-400">Notifications out.</span>
          </h1>
          <p className="text-slate-300 text-lg mb-10 leading-relaxed">
            Mark attendance once and let AttendFlow automatically notify parents when a student is absent.
          </p>

          {/* Three Feature Cards */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all hover:bg-white/10">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
                <UserX className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-base">Automatic Attendance Alerts</h3>
                <p className="text-slate-400 text-sm mt-0.5">Mark a student absent and the system creates instant alert events.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all hover:bg-white/10">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-base">Automatic SMS & Email</h3>
                <p className="text-slate-400 text-sm mt-0.5">Rules automatically trigger personalized parent SMS and email alerts.</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all hover:bg-white/10">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-base">Parent Informed Instantly</h3>
                <p className="text-slate-400 text-sm mt-0.5">Guardians receive immediate updates regarding their child's attendance.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-slate-400 text-xs">
          © 2026 AttendFlow Educational Communication Systems.
        </div>
      </div>

      {/* Right Side: Sign In Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
        {/* Mobile Header Logo */}
        <div className="absolute top-6 left-6 lg:hidden flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-indigo-400 flex items-center justify-center">
            <Droplet className="w-4 h-4 fill-current" />
          </div>
          <span className="font-bold text-xl text-slate-900 dark:text-white">AttendFlow</span>
        </div>

        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-8 md:p-10">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">Welcome back</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Sign in to manage attendance and student communication.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="educator@school.edu"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400 hover:text-slate-900">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-500">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full bg-[#0F172A] hover:bg-[#1E293B] dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2 text-sm"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 dark:border-slate-800 pt-6">
            <p className="text-xs text-slate-500">
              Don't have an account?{' '}
              <a href="#" className="font-semibold text-indigo-600 hover:underline">
                Contact your administrator
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
