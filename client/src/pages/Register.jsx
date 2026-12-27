import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import { useStoreName } from '../store/settingsStore';
import AuthCard from '../components/ui/AuthCard';
import AuthForm from '../components/ui/AuthForm';
import GoogleButton from '../components/ui/GoogleButton';

const linkClass = 'font-semibold underline underline-offset-4';

const Register = () => {
  const { register, loading, isAuthenticated } = useAuthStore();
  const storeName = useStoreName();
  const { state } = useLocation();
  const [sentTo, setSentTo] = useState(null);

  const handleRegister = async ({ name, email, newPassword }) => {
    const result = await register(name, email, newPassword);
    if (!result.success) return result.message;
    if (result.needsConfirmation) setSentTo(email);
    else toast.success(`Welcome to ${storeName}!`);
    return null;
  };

  if (isAuthenticated) return <Navigate to={state?.from ?? '/'} replace />;

  if (sentTo) {
    return (
      <AuthCard
        title="Check your email"
        subtitle={`We sent a link to ${sentTo}. Open it to confirm your account, then sign in.`}
        footer={<Link to="/login" state={state} className={linkClass}>Go to sign in</Link>}
      />
    );
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Keep your bag on every device, review what you buy and post in the community."
      footer={<>Already have an account? <Link to="/login" state={state} className={linkClass}>Sign in</Link></>}
    >
      <AuthForm
        fields={['name', 'email', 'newPassword']}
        submitLabel="Create account"
        loading={loading}
        onSubmit={handleRegister}
      />
      <GoogleButton>Sign up with Google</GoogleButton>
    </AuthCard>
  );
};

export default Register;
