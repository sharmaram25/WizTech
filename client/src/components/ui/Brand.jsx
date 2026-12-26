import useSettingsStore from '../../store/settingsStore';

const Brand = () => {
  const { name, logoUrl } = useSettingsStore((state) => state.settings);

  return (
    <span className="flex min-w-0 items-center gap-2.5">
      {logoUrl && <img src={logoUrl} alt="" className="h-9 w-9 flex-shrink-0 object-contain" />}
      <span className="display truncate text-2xl leading-tight">{name}</span>
    </span>
  );
};

export default Brand;
