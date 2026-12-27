import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const look = 'flex min-h-[2rem] flex-shrink-0 items-center font-bold text-accent underline underline-offset-4';

// A short message with one thing to do about it: a link when given `to`, otherwise a button.
export const nudge = ({ id, text, action, to, state, onAct }) =>
  toast(
    ({ id: shown }) => {
      const handleClick = () => {
        toast.dismiss(shown);
        onAct?.();
      };
      return (
        <span className="flex items-center gap-4">
          {text}
          {to ? (
            <Link to={to} state={state} onClick={handleClick} className={look}>{action}</Link>
          ) : (
            <button type="button" onClick={handleClick} className={look}>{action}</button>
          )}
        </span>
      );
    },
    { id, duration: 6000 }
  );
