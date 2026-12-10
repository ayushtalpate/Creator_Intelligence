import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { toast } from 'sonner';
import AuthShell from './AuthShell';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Enter your full name'),
    email: z.string().email('Enter a valid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(/[A-Z]/, 'Include at least one uppercase letter')
      .regex(/[0-9]/, 'Include at least one number'),
    confirmPassword: z.string(),
    terms: z.literal(true, {
      errorMap: () => ({ message: 'You must accept the terms and conditions' }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default function Register() {
  const navigate = useNavigate();
  const { register: registerUser, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  const onSubmit = async (values) => {
    try {
      await registerUser(values);
      toast.success('Account created! Let’s configure your creator workspace.');
      navigate('/onboarding');
    } catch (err) {
      toast.error(err?.message || 'Registration failed');
    }
  };

  return (
    <AuthShell
      title="Create your CreatorPulse account"
      subtitle="Start transforming YouTube metrics and audience feedback into your next winning upload."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full name"
          icon={User}
          placeholder="Alex Morgan"
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <Input
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="alex@codewithalex.dev"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          icon={Lock}
          placeholder="Minimum 8 chars, 1 uppercase, 1 number"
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

        <Input
          label="Confirm password"
          type={showPassword ? 'text' : 'password'}
          icon={Lock}
          placeholder="Repeat password"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <div className="space-y-1">
          <label className="inline-flex items-start gap-2 text-xs text-text-secondary cursor-pointer">
            <input
              type="checkbox"
              className="mt-0.5 rounded border-border-strong bg-bg-secondary text-accent-primary focus:ring-accent-primary"
              {...register('terms')}
            />
            <span>
              I agree to the CreatorPulse{' '}
              <span className="text-text-primary underline">Terms of Service</span> and{' '}
              <span className="text-text-primary underline">YouTube API Data Policy</span>.
            </span>
          </label>
          {errors.terms && (
            <p className="text-xs text-status-danger">{errors.terms.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Create account
        </Button>
      </form>

      <p className="text-xs text-center text-text-secondary">
        Already have an account?{' '}
        <Link to="/login" className="text-accent-primary hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
