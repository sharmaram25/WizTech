import { useEffect } from 'react';
import useSettingsStore from '../store/settingsStore';

export const useTitle = (title) => {
  const { name, tagline } = useSettingsStore((state) => state.settings);

  useEffect(() => {
    document.title = title ? `${title} | ${name}` : `${name} | ${tagline}`;
  }, [title, name, tagline]);
};
