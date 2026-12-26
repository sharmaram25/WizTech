import { useState } from 'react';
import toast from 'react-hot-toast';
import useSettingsStore from '../../store/settingsStore';
import { toRoom } from '../../utils/colour';
import Button from '../ui/Button';
import Field from '../ui/Field';
import AdminHead from './AdminHead';

const currencies = [
  { currency: 'INR', locale: 'en-IN', label: 'Indian rupee' },
  { currency: 'USD', locale: 'en-US', label: 'US dollar' },
  { currency: 'EUR', locale: 'en-IE', label: 'Euro' },
  { currency: 'GBP', locale: 'en-GB', label: 'British pound' },
  { currency: 'AED', locale: 'en-AE', label: 'UAE dirham' },
  { currency: 'AUD', locale: 'en-AU', label: 'Australian dollar' },
  { currency: 'CAD', locale: 'en-CA', label: 'Canadian dollar' },
  { currency: 'SGD', locale: 'en-SG', label: 'Singapore dollar' }
];

const accents = ['#ff4a1c', '#ffc400', '#19c37d', '#1fb6ff', '#5b5bff', '#ff5fa2'];

const example = ({ currency, locale }) => new Intl.NumberFormat(locale, { style: 'currency', currency }).format(129999);

const Settings = () => {
  const { settings, save } = useSettingsStore();
  const [form, setForm] = useState({ ...settings, logoUrl: settings.logoUrl ?? '' });
  const [saving, setSaving] = useState(false);
  const { ink } = toRoom(form.accent);

  const field = (name) => ({ value: form[name], onChange: (event) => setForm({ ...form, [name]: event.target.value }) });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    const result = await save(form);
    setSaving(false);
    if (result.success) toast.success('Store settings saved');
    else toast.error(result.message);
  };

  return (
    <section>
      <AdminHead title="Settings" hint="Rebrand the whole store. Changes show everywhere as soon as you save." />
      <form onSubmit={handleSubmit} className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div className="space-y-4">
          <Field label="Store name" required maxLength={60} {...field('name')} />
          <Field label="Headline on the home page" required maxLength={140} {...field('tagline')} />
          <Field label="Logo address (optional)" type="url" pattern="https://.*" title="Start with https://" placeholder="https://" maxLength={500} hint="Square images work best. It sits next to the name." {...field('logoUrl')} />
          <Field
            label="Currency"
            as="select"
            hint="Changes how prices are written. It does not convert the amounts."
            value={form.currency}
            onChange={(event) => {
              const { currency, locale } = currencies.find((item) => item.currency === event.target.value);
              setForm({ ...form, currency, locale });
            }}
          >
            {currencies.map((item) => <option key={item.currency} value={item.currency}>{item.label}: {example(item)}</option>)}
          </Field>
        </div>
        <div>
          <p className="mb-1.5 font-semibold">Store colour</p>
          <div style={{ background: form.accent, color: ink }} className="flex min-h-[14rem] items-end overflow-hidden rounded-tile p-6 transition-colors duration-500">
            <p className="display text-6xl">{form.name || 'Your store'}</p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {accents.map((accent) => (
              <button
                key={accent}
                type="button"
                aria-label={`Use ${accent}`}
                aria-pressed={form.accent === accent}
                onClick={() => setForm({ ...form, accent })}
                style={{ background: accent }}
                className={`h-11 w-11 rounded-full transition active:scale-90 ${form.accent === accent ? 'ring-[3px] ring-ink ring-offset-2' : ''}`}
              />
            ))}
            <input type="color" aria-label="Another colour" {...field('accent')} className="h-11 w-16 cursor-pointer rounded-xl bg-transparent" />
          </div>
        </div>
        <div><Button type="submit" size="lg" disabled={saving}>{saving ? 'Saving...' : 'Save settings'}</Button></div>
      </form>
    </section>
  );
};

export default Settings;
