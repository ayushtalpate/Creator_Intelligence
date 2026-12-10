import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import AuthShell from './AuthShell';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
});

export default function Login() {
  const navigate = useNavigate();
  const { login, enterDemoMode, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'alex@codewithalex.dev',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (values) => {
    try {
      const res = await login(values);
      toast.success(
        res.isDemo
          ? 'Backend offline — launched Demo Mode for CodeWithAlex'
          : 'Signed in successfully'
      );
      navigate('/dashboard');
    } catch (err) {
      toast.error(err?.message || 'Unable to sign in');
    }
  };

  const handleGoogleSignIn = () => {
    toast.info('Google OAuth redirects to Spring Boot /oauth2/authorization/google when backend is running.');
  };

  const handleDemoSession = () => {
    enterDemoMode();
    toast.success('Entered Demo Mode as Alex Morgan (CodeWithAlex)');
    navigate('/dashboard');
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in with your CreatorPulse credentials to access channel intelligence."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="you@channel.dev"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          icon={Lock}
          placeholder="••••••••"
          error={errors.password?.message}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-text-muted hover:text-text-primary"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          }
          {...register('password')}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="inline-flex items-center gap-2 text-text-secondary cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-border-strong bg-bg-secondary text-accent-primary focus:ring-accent-primary"
              {...register('rememberMe')}
            />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="text-accent-primary hover:underline font-medium"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Sign in
        </Button>
      </form>

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-border-subtle" />
        <span className="px-3 text-xs text-text-muted">or continue with</span>
        <div className="flex-grow border-t border-border-subtle" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <Button
          variant="secondary"
          className="w-full"
          onClick={handleGoogleSignIn}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
            />
            <path
              fill="#FBBC05"
              d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.1-1.7.4-2.5L1.6 7C.6 9 0 10.9 0 13s.6 4 1.6 6l3.7-2.8z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5L1.6 17.1C3.5 21.1 7.4 24 12 24z"
            />
          </svg>
          Google OAuth
        </Button>

        <Button
          variant="outline"
          icon={Sparkles}
          className="w-full"
          onClick={handleDemoSession}
        >
          Explore Demo Mode
        </Button>
      </div>

      <p className="text-xs text-center text-text-secondary">
        New to CreatorPulse?{' '}
        <Link to="/register" className="text-accent-primary hover:underline font-medium">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
