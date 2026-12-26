import { useState } from 'react';
import toast from 'react-hot-toast';
import { useLoad } from '../../hooks/useLoad';
import { listRoles, listUsers, setUserRole } from '../../services/users';
import useAuthStore from '../../store/authStore';
import { longDate } from '../../utils/time';
import Avatar from '../ui/Avatar';
import { LoadError } from '../ui/Notice';
import { Skeletons } from '../ui/Skeleton';
import AdminHead from './AdminHead';

const People = () => {
  const currentUserId = useAuthStore((state) => state.user.id);
  const { data: users, error, reload } = useLoad('admin:users', listUsers);
  const { data: roles = [] } = useLoad('admin:roles', listRoles);
  const [search, setSearch] = useState('');

  const handleRoleChange = async (user, role) => {
    try {
      await setUserRole(user.id, role);
      toast.success(`${user.name} is now: ${roles.find((item) => item.name === role).label}`);
    } catch (roleError) {
      toast.error(roleError.message);
    }
    reload();
  };

  const term = search.trim().toLowerCase();
  const visible = (users ?? []).filter((user) => `${user.name} ${user.email}`.toLowerCase().includes(term));

  return (
    <section>
      <AdminHead title="People" hint="Everyone with an account, and what each of them may do. Nobody can change their own role.">
        <input type="search" aria-label="Search people" placeholder="Name or email" value={search} onChange={(event) => setSearch(event.target.value)} className="field sm:!w-72" />
      </AdminHead>

      {error && !users ? (
        <LoadError what="People" onRetry={reload} />
      ) : !users ? (
        <div className="space-y-2"><Skeletons count={6} className="h-16" /></div>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {visible.map((user) => (
            <li key={user.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
              <Avatar name={user.name} />
              <div className="min-w-[10rem] flex-1">
                <p className="font-semibold">{user.name}{user.id === currentUserId && <span className="font-normal text-mute"> (you)</span>}</p>
                <p className="break-all text-sm text-mute">{user.email}</p>
              </div>
              <p className="text-sm text-mute">Joined {longDate(user.created_at)}</p>
              <select
                aria-label={`Role for ${user.name}`}
                value={user.role}
                disabled={user.id === currentUserId}
                onChange={(event) => handleRoleChange(user, event.target.value)}
                className="field !w-auto !py-2 disabled:opacity-60"
              >
                {roles.map((role) => <option key={role.name} value={role.name}>{role.label}</option>)}
              </select>
            </li>
          ))}
          {visible.length === 0 && <li className="py-6 text-mute">Nobody matches “{search}”.</li>}
        </ul>
      )}
    </section>
  );
};

export default People;
