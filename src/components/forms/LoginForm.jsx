'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, Radio, Sparkles, GraduationCap } from 'lucide-react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { loginSchema } from '@/utils/schemas';
import { useAuth } from '@/context/AuthContext';
import { roleRedirect } from '@/utils/helpers';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const user = await login(values);
      toast.success(`Welcome back, ${user.name || user.email}!`);
      navigate(roleRedirect(user.role), { replace: true });
    } catch (err) {
      const message = err?.response?.data?.message || 'Invalid credentials. Please try again.';
      setError('root', { message });
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-surface-950 overflow-hidden relative">
      {/* Global Decorative Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-10 lg:opacity-0 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-none from-surface-950 via-surface-950/80 to-brand-900/20" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px]" />
      </div>

      {/* Left Panel - Visuals & Branding (Desktop Only for split layout) */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center p-12 z-10">
        {/* Animated Gradient Background inside the left panel */}
        <div className="absolute inset-4 rounded-[2.5rem] overflow-hidden bg-gradient-dark border border-white/5 shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 via-transparent to-brand-900/30" />
          
          <div className="absolute inset-0 flex flex-col justify-between p-12 z-10">
            <div>
              <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-glass mb-8">
                <Sparkles size={16} className="text-brand-300" />
                <span className="text-sm font-medium text-white tracking-wide">Next-Gen Learning Platform</span>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                Empower your <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-400">
                  educational journey.
                </span>
              </h1>
              <p className="text-lg text-surface-300 max-w-md leading-relaxed">
                Streamline content delivery, engage students, and track progress all in one unified, beautiful workspace.
              </p>
              
              <div className="flex items-center gap-6 mt-12">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-surface-900 bg-surface-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="avatar" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-sm text-surface-300">
                  <span className="text-white font-semibold">1,000+</span> educators joined this month
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-[420px] bg-surface-900/40 lg:bg-transparent p-8 lg:p-0 rounded-3xl border border-white/10 lg:border-none shadow-glass lg:shadow-none backdrop-blur-xl lg:backdrop-blur-none relative"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-brand mb-4 shadow-glow">
              <Radio size={24} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">EduBroadcast</h1>
            <div className="inline-flex items-center gap-2 bg-brand-500/20 px-3 py-1 rounded-full border border-brand-500/30 mt-3">
              <Sparkles size={12} className="text-brand-300" />
              <span className="text-xs font-medium text-brand-300">Next-Gen Platform</span>
            </div>
          </div>

          <div className="mb-8 lg:mb-12 text-center lg:text-left">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-surface-400 text-sm">Please enter your details to sign in</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {errors.root && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-3.5 rounded-xl bg-danger-500/10 border border-danger-500/30 text-sm text-danger-400 flex items-center gap-2"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-danger-500" />
                {errors.root.message}
              </motion.div>
            )}

            <div className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                required
                placeholder="you@school.edu"
                error={errors.email?.message}
                autoComplete="email"
                {...register('email')}
              />

              <Input
                label="Password"
                type="password"
                required
                placeholder="••••••••"
                error={errors.password?.message}
                autoComplete="current-password"
                {...register('password')}
              />
            </div>

            <div className="flex items-center justify-between mt-2 mb-6">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded border-surface-700 bg-surface-800 text-brand-500 focus:ring-brand-500 focus:ring-offset-surface-900 transition-colors" />
                <span className="text-sm text-surface-400 group-hover:text-surface-300 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-sm text-brand-400 hover:text-brand-300 transition-colors font-medium">
                Forgot password?
              </a>
            </div>

            <Button type="submit" loading={loading} className="w-full h-12 text-base font-medium shadow-glow" size="lg">
              <LogIn size={18} className="mr-2" />
              Sign In
            </Button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-8 p-5 rounded-2xl bg-surface-800/50 lg:bg-brand-500/5 border border-white/5 lg:border-brand-500/10 relative overflow-hidden group hover:bg-white/10 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-700" />
            <div className="flex items-center gap-2 mb-3 relative z-10">
              <GraduationCap size={18} className="text-brand-400" />
              <h3 className="text-sm font-semibold text-white">Demo Credentials</h3>
            </div>
            <div className="space-y-2 text-sm text-surface-300 relative z-10">
              <div className="flex justify-between items-center bg-surface-900/60 p-2 rounded-lg border border-white/5">
                <span className="text-surface-400">Teacher</span>
                <span className="font-mono text-xs">teacher@school.edu / password123</span>
              </div>
              <div className="flex justify-between items-center bg-surface-900/60 p-2 rounded-lg border border-white/5">
                <span className="text-surface-400">Principal</span>
                <span className="font-mono text-xs">principal@school.edu / password123</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
