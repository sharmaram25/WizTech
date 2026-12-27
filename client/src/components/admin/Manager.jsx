import { useState } from 'react';
import toast from 'react-hot-toast';
import { useLoad } from '../../hooks/useLoad';
import { forget } from '../../utils/cache';
import { confirm } from '../../utils/confirm';
import Button from '../ui/Button';
import Dialog from '../ui/Dialog';
import { LoadError } from '../ui/Notice';
import Photo from '../ui/Photo';
import { Skeletons } from '../ui/Skeleton';
import AdminHead from './AdminHead';

// A list with a form to add, change and delete. Products, stories and jobs all use it.
//   describe(item) -> { image, title, note, side, warn }
//   Fields gets { form, setForm, field }, where field('name') wires up an input.
const Manager = ({ title, hint, noun, cacheKey, load, emptyForm, toForm, save, remove, describe, deleteNote = 'It cannot be brought back.', Fields, children }) => {
  const { data: items, error, reload } = useLoad(cacheKey, load);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const open = (item) => {
    setForm(item ? toForm(item) : emptyForm);
    setEditing(item ?? {});
  };

  // The shop keeps copies of all this, so start it afresh.
  const refresh = () => {
    forget();
    reload();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await save(editing.id, form);
      toast.success(editing.id ? 'Changes saved' : `New ${noun} added`);
      setEditing(null);
      refresh();
    } catch (saveError) {
      toast.error(saveError.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!(await confirm({ title: `Delete ${describe(item).title}?`, text: deleteNote, action: 'Delete' }))) return;
    try {
      await remove(item.id);
      toast.success('Deleted');
      refresh();
    } catch (deleteError) {
      toast.error(deleteError.message);
    }
  };

  const field = (name) => ({
    name,
    value: form[name],
    onChange: (event) => setForm((current) => ({ ...current, [name]: event.target.value }))
  });
  const checkbox = (name) => ({
    name,
    checked: form[name],
    onChange: (event) => setForm((current) => ({ ...current, [name]: event.target.checked }))
  });

  return (
    <section>
      <AdminHead title={title} hint={hint}>
        <Button onClick={() => open(null)}>Add {noun}</Button>
      </AdminHead>

      {error && !items ? (
        <LoadError what={title} onRetry={reload} />
      ) : !items ? (
        <div className="space-y-2"><Skeletons count={5} className="h-20" /></div>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item) => {
            const { image, title: name, note, side, warn } = describe(item);
            return (
              <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                {image !== undefined && <Photo src={image} sizes="56px" className="h-14 w-14 flex-shrink-0 rounded-2xl" />}
                <div className="min-w-[10rem] flex-1">
                  <p className="font-semibold">{name}</p>
                  <p className="text-sm text-mute">{note}</p>
                </div>
                {side && <p className={`text-sm font-semibold ${warn ? 'text-danger' : ''}`}>{side}</p>}
                <div className="flex gap-1">
                  <Button variant="quiet" size="sm" onClick={() => open(item)} aria-label={`Edit ${name}`}>Edit</Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(item)} aria-label={`Delete ${name}`}>Delete</Button>
                </div>
              </li>
            );
          })}
          {items.length === 0 && <li className="py-6 text-mute">Nothing here yet.</li>}
        </ul>
      )}
      {items && children}

      <Dialog isOpen={Boolean(editing)} onClose={() => setEditing(null)} title={editing?.id ? `Edit ${noun}` : `Add ${noun}`}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Fields form={form} setForm={setForm} field={field} checkbox={checkbox} />
          <Button type="submit" size="lg" disabled={saving} className="w-full">{saving ? 'Saving...' : 'Save'}</Button>
        </form>
      </Dialog>
    </section>
  );
};

export const lines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean);

export default Manager;
