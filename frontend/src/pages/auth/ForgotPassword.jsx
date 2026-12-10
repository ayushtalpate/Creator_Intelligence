import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { toast } from 'sonner';
import AuthShell from './AuthShell';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { authService } from '../../services/authService';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
});

export default function ForgotPassword() {
  const [submittedEmail, setSubmittedEmail] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async ({ email }) => {
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSubmittedEmail(email);
      toast.success('Reset instructions prepared');
    } catch (err) {
      toast.error(err?.message || 'Unable to process request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email associated with your CreatorPulse account and we’ll send a reset link."
    >
      {submittedEmail ? (
        <div className="rounded-xl bg-bg-card border border-border-subtle p-6 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-status-success/15 text-status-success flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary">Check your inbox</h3>
            <p className="text-xs text-text-secondary mt-1 leading-relaxed">
              If an account exists for <span className="text-text-primary font-medium">{submittedEmail}</span>,
              you will receive password reset instructions shortly.
            </p>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Link to="/reset-password" className="text-xs text-accent-primary hover:underline font-medium">
              Preview reset password screen →
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email address"
            type="email"
            icon={Mail}
            placeholder="alex@codewithalex.dev"
            error={errors.email?.message}
            {...register('email')}
          />
          <Button type="submit" className="w-full" size="lg" loading={loading}>
            Send reset instructions
          </Button>
        </form>
      )}

      <Link
        to="/login"
        className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to sign in
      </Link>
    </AuthShell>
  );
}
