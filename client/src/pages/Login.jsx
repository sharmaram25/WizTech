import { Link, Navigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import { useStoreName } from '../store/settingsStore';
import AuthCard from '../components/ui/AuthCard';
import AuthForm from '../components/ui/AuthForm';
import GoogleButton from '../components/ui/GoogleButton';

const linkClass = 'font-semibold underline underline-offset-4';

const Login = () => {
  const { login, loading, isAuthenticated } = useAuthStore();
  const storeName = useStoreName();
  const { state } = useLocation();

  const handleLogin = async ({ email, password }) => {
    const result = await login(email, password);
    if (!result.success) return result.message;
    toast.success('Welcome back');
    return null;
  };

  if (isAuthenticated) return <Navigate to={state?.from ?? '/'} replace />;

  return (
    <AuthCard
      title="Welcome back"
      subtitle={`Your ${storeName} bag, reviews and posts are waiting.`}
      footer={<>New here? <Link to="/register" state={state} className={linkClass}>Create an account</Link></>}
    >
      <AuthForm fields={['email', 'password']} submitLabel="Sign in" loading={loading} onSubmit={handleLogin} />
      <p className="mt-5 text-center">
        <Link to="/forgot-password" state={state} className={linkClass}>Forgot your password?</Link>
      </p>
      <GoogleButton>Continue with Google</GoogleButton>
    </AuthCard>
  );
};

export default Login;
