import { useStoreName } from '../../store/settingsStore';
import { timeAgo } from '../../utils/time';
import Avatar from './Avatar';
import Badge from './Badge';

// Who wrote something, and when.
const Byline = ({ name, byTeam, date, small = false }) => {
  const storeName = useStoreName();

  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar name={name} className={small ? 'h-8 w-8 text-xs' : undefined} />
      <p className="min-w-0 text-sm leading-tight">
        <span className="font-semibold">{name}</span>
        {byTeam && <Badge className="ml-1.5 align-middle">{storeName}</Badge>}
        <span className="block text-mute">{timeAgo(date)}</span>
      </p>
    </div>
  );
};

export default Byline;
