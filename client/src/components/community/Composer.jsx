import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { ImagePlus, X } from 'lucide-react';
import { useLoad } from '../../hooks/useLoad';
import { listProducts } from '../../services/catalogue';
import { addPost, MAX_PHOTO_MB } from '../../services/community';
import useAuthStore from '../../store/authStore';
import Button from '../ui/Button';
import Field from '../ui/Field';

const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const Composer = ({ onPosted }) => {
  const userId = useAuthStore((state) => state.user.id);
  const { data: products = [] } = useLoad('products:names', () => listProducts({ sort: 'name' }));
  const [form, setForm] = useState({ title: '', caption: '', productId: '' });
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);
  const preview = useMemo(() => photo && URL.createObjectURL(photo), [photo]);

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const field = (name) => ({ value: form[name], onChange: (event) => setForm({ ...form, [name]: event.target.value }) });

  const handlePhoto = (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (!TYPES.includes(file.type)) toast.error('Choose a JPEG, PNG, WebP or GIF photo.');
    else if (file.size > MAX_PHOTO_MB * 1024 * 1024) toast.error(`Choose a photo smaller than ${MAX_PHOTO_MB} MB.`);
    else setPhoto(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await addPost(userId, { title: form.title.trim(), caption: form.caption.trim(), productId: form.productId, photo });
      toast.success('Your post is up');
      onPosted();
    } catch (error) {
      toast.error(error.message);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {preview ? (
        <div className="relative">
          <img src={preview} alt="Your photo" className="max-h-80 w-full rounded-tile object-cover" />
          <button type="button" onClick={() => setPhoto(null)} aria-label="Remove photo" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-ink text-room">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <label className="flex min-h-[9rem] cursor-pointer flex-col items-center justify-center gap-2 rounded-tile bg-wash p-6 text-center font-semibold hover:bg-line has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px]">
          <ImagePlus className="h-7 w-7" aria-hidden="true" />
          Add a photo
          <span className="text-sm font-normal text-mute">Optional, up to {MAX_PHOTO_MB} MB</span>
          <input type="file" accept={TYPES.join(',')} onChange={handlePhoto} className="sr-only" />
        </label>
      )}
      <Field label="Title" required maxLength={200} {...field('title')} />
      <Field label="What is the story?" as="textarea" rows={4} maxLength={2000} {...field('caption')} />
      <Field label="Which product is it about?" as="select" hint="Your post will also show on that product's page." {...field('productId')}>
        <option value="">None in particular</option>
        {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
      </Field>
      <Button type="submit" size="lg" disabled={saving} className="w-full">{saving ? 'Posting...' : 'Post'}</Button>
    </form>
  );
};

export default Composer;
