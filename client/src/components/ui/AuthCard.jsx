import { useRoom } from '../../hooks/useRoom';
import { useTitle } from '../../hooks/useTitle';
import useSettingsStore from '../../store/settingsStore';

// Signing in happens in the store's own colour.
const AuthCard = ({ title, subtitle, children, footer }) => {
  const accent = useSettingsStore((state) => state.settings.accent);

  useRoom(accent);
  useTitle(title);

  return (
    <div className="shell grid gap-8 py-6 lg:min-h-[80vh] lg:grid-cols-2 lg:items-center lg:gap-16">
      <div>
        <h1 className="display text-[clamp(3rem,8vw,7.5rem)]">{title}</h1>
        <p className="mt-5 max-w-[28rem] text-xl">{subtitle}</p>
        {!children && footer && <p className="mt-8">{footer}</p>}
      </div>
      {children && (
        <div className="sheet w-full max-w-lg rounded-[2rem] p-6 sm:p-10">
          {children}
          {footer && <p className="mt-8 text-center">{footer}</p>}
        </div>
      )}
    </div>
  );
};

export default AuthCard;
