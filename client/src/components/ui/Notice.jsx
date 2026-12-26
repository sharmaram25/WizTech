import { supabase } from '../../utils/supabase';
import Button from './Button';

// Says why there is nothing here, and what to do about it. Pass as="h1" where it is the whole page.
const Notice = ({ as: Title = 'h2', title, children, action, to, onAction }) => (
  <div className="flex flex-col items-start gap-4 rounded-tile bg-wash p-8 sm:p-10">
    <Title className="title text-2xl sm:text-3xl">{title}</Title>
    {children && <p className="max-w-prose text-mute">{children}</p>}
    {action && <Button to={to} onClick={onAction}>{action}</Button>}
  </div>
);

export const LoadError = ({ what, onRetry }) =>
  supabase ? (
    <Notice title={`${what} could not be loaded`} action="Try again" onAction={onRetry}>
      Check your connection. If this keeps happening, the store may be paused.
    </Notice>
  ) : (
    <Notice title="Not connected yet">
      Add the Supabase address and key to client/.env, then start the app again. The README shows how.
    </Notice>
  );

export default Notice;
