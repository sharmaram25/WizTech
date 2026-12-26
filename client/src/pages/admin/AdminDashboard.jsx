import { useSearchParams } from 'react-router-dom';
import Careers from '../../components/admin/Careers';
import Community from '../../components/admin/Community';
import Journal from '../../components/admin/Journal';
import Overview from '../../components/admin/Overview';
import People from '../../components/admin/People';
import Products from '../../components/admin/Products';
import Settings from '../../components/admin/Settings';
import { useTitle } from '../../hooks/useTitle';
import useAuthStore, { can } from '../../store/authStore';

// Each area needs a permission. The database checks the same one on every request.
const areas = [
  { id: 'overview', label: 'Overview', permission: 'analytics.read', Content: Overview },
  { id: 'products', label: 'Products', permission: 'catalogue.manage', Content: Products },
  { id: 'community', label: 'Community', permission: 'content.manage', Content: Community },
  { id: 'journal', label: 'Journal', permission: 'content.manage', Content: Journal },
  { id: 'careers', label: 'Careers', permission: 'content.manage', Content: Careers },
  { id: 'people', label: 'People', permission: 'users.manage', Content: People },
  { id: 'settings', label: 'Settings', permission: 'settings.manage', Content: Settings }
];

const AdminDashboard = () => {
  const user = useAuthStore((state) => state.user);
  const [params, setParams] = useSearchParams();
  const allowed = areas.filter((area) => can(user, area.permission));
  // Falls back to the first area if access to the open one is taken away.
  const { id, label, Content } = allowed.find((area) => area.id === params.get('area')) ?? allowed[0];

  useTitle(label);

  return (
    <div className="shell pt-4">
      <h1 className="display text-[clamp(2.5rem,8vw,7rem)]">Run the store</h1>
      <nav aria-label="Store areas" className="no-bar -mx-4 mb-10 mt-6 flex gap-2 overflow-x-auto px-4 sm:-mx-8 sm:px-8">
        {allowed.map((area) => (
          <button
            key={area.id}
            type="button"
            aria-current={area.id === id ? 'page' : undefined}
            onClick={() => setParams({ area: area.id }, { replace: true })}
            className={`min-h-[2.75rem] flex-shrink-0 rounded-full px-5 font-semibold transition active:scale-95 ${area.id === id ? 'bg-ink text-room' : 'bg-wash hover:bg-line'}`}
          >
            {area.label}
          </button>
        ))}
      </nav>
      <div key={id} className="animate-rise"><Content /></div>
    </div>
  );
};

export default AdminDashboard;
