import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import AuthCard from '../components/ui/AuthCard';
import AuthForm from '../components/ui/AuthForm';

const ForgotPassword = () => {
  const { requestPasswordReset, loading } = useAuthStore();
  const { state } = useLocation();
  const [sentTo, setSentTo] = useState(null);

  const handleSubmit = async ({ email }) => {
    const result = await requestPasswordReset(email);
    if (!result.success) return result.message;
    setSentTo(email);
    return null;
  };

  const footer = <Link to="/login" state={state} className="font-semibold underline underline-offset-4">Back to sign in</Link>;

  // Says "if", so the form does not reveal who has an account.
  return sentTo ? (
    <AuthCard
      title="Check your email"
      subtitle={`If ${sentTo} has an account, a link to choose a new password is on its way.`}
      footer={footer}
    />
  ) : (
    <AuthCard title="Forgot your password?" subtitle="We will email you a link to choose a new one." footer={footer}>
      <AuthForm fields={['email']} submitLabel="Send link" loading={loading} onSubmit={handleSubmit} />
    </AuthCard>
  );
};

export default ForgotPassword;
