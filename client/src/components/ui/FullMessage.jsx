import { useRoom } from '../../hooks/useRoom';
import { useTitle } from '../../hooks/useTitle';
import useSettingsStore from '../../store/settingsStore';
import Button from './Button';

const FullMessage = ({ title, children }) => {
  const accent = useSettingsStore((state) => state.settings.accent);

  useRoom(accent);
  useTitle(title);

  return (
    <div className="shell flex min-h-[70vh] flex-col items-start justify-center py-10">
      <h1 className="display max-w-[12ch] text-[clamp(3rem,11vw,10rem)]">{title}</h1>
      <p className="mt-6 max-w-prose text-xl">{children}</p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Button to="/shop" size="lg">Go to the shop</Button>
        <Button to="/" size="lg" variant="quiet">Home</Button>
      </div>
    </div>
  );
};

export default FullMessage;
