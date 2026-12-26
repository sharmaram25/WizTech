import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import AuthCard from '../components/ui/AuthCard';
import AuthForm from '../components/ui/AuthForm';

// The emailed link signs the person in, which is what allows the change.
const ResetPassword = () => {
  const { updatePassword, loading, isAuthenticated, initialized } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async ({ newPassword }) => {
    const result = await updatePassword(newPassword);
    if (result.success) {
      toast.success('Your password has been changed');
      navigate('/', { replace: true });
    } else {
      toast.error(result.message);
    }
  };

  if (!initialized) return <AuthCard title="One moment" subtitle="Checking your link..." />;

  if (!isAuthenticated) {
    return (
      <AuthCard
        title="This link has expired"
        subtitle="Links work once and only for a short time."
        footer={<Link to="/forgot-password" className="font-semibold underline underline-offset-4">Send a new link</Link>}
      />
    );
  }

  return (
    <AuthCard title="Choose a new password" subtitle="You will stay signed in on this device.">
      <AuthForm fields={['newPassword']} submitLabel="Save password" loading={loading} onSubmit={handleSubmit} />
    </AuthCard>
  );
};

export default ResetPassword;
