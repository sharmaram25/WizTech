import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore, { isStaff } from '../../store/authStore';
import useDockStore from '../../store/dockStore';
import useSavedStore from '../../store/savedStore';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

const AccountPanel = () => {
  const { user, logout } = useAuthStore();
  const close = useDockStore((state) => state.close);
  const saved = useSavedStore((state) => state.ids.length);
  const { pathname, search, state } = useLocation();
  // Brings people back to what they were doing.
  const back = { from: state?.from ?? `${pathname}${search}` };

  if (!user) {
    return (
      <div className="p-6 pb-4">
        <p className="title text-3xl">Hello there</p>
        <p className="mb-6 mt-2 text-mute">Sign in to keep your bag on every device, review what you buy and post in the community.</p>
        <div className="grid grid-cols-2 gap-2">
          <Button to="/login" state={back} variant="accent">Sign in</Button>
          <Button to="/register" state={back} variant="quiet">Sign up</Button>
          <Button to="/saved" variant="quiet">Saved{saved > 0 && ` (${saved})`}</Button>
          <Button to="/help" variant="quiet">Help</Button>
        </div>
      </div>
    );
  }

  const handleLogout = async () => {
    close();
    await logout();
    toast.success('You are signed out');
  };

  return (
    <div className="p-6 pb-4">
      <div className="mb-6 flex items-center gap-4">
        <Avatar name={user.name} className="h-14 w-14 text-lg" />
        <div className="min-w-0">
          <p className="title truncate text-2xl">{user.name}</p>
          <p className="truncate text-sm text-mute">{user.email}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {isStaff(user) && (
          <Button to="/admin" variant="accent" className="col-span-2">Run the store</Button>
        )}
        <Button to="/profile" variant="quiet">Your profile</Button>
        <Button to="/saved" variant="quiet">Saved{saved > 0 && ` (${saved})`}</Button>
        <Button to="/help" variant="quiet">Help</Button>
        <Button onClick={handleLogout} variant="quiet">Sign out</Button>
      </div>
    </div>
  );
};

export default AccountPanel;
