import { useState } from 'react';
import toast from 'react-hot-toast';
import { useLoad } from '../../hooks/useLoad';
import { deleteProduct, listAllProducts, listCategories, saveProduct } from '../../services/catalogue';
import useSettingsStore, { useFormatPrice } from '../../store/settingsStore';
import { roomStyle, sampleTone } from '../../utils/colour';
import Button from '../ui/Button';
import Field, { Checkbox } from '../ui/Field';
import Photo from '../ui/Photo';
import Manager, { lines } from './Manager';

const emptyForm = {
  name: '', description: '', categoryId: '', price: '', priceBefore: '', stock: '', images: '',
  tone: '', features: '', specifications: '', isFeatured: false, isActive: true
};

const toForm = (product) => ({
  name: product.name,
  description: product.description,
  categoryId: product.categoryId,
  price: product.price,
  priceBefore: product.priceBefore ?? '',
  stock: product.stock,
  images: product.images.join('\n'),
  tone: product.tone ?? '',
  features: product.features.join('\n'),
  specifications: Object.entries(product.specifications).map(([key, value]) => `${key}: ${value}`).join('\n'),
  isFeatured: product.isFeatured,
  isActive: product.isActive
});

const save = async (id, form) => {
  const images = lines(form.images);
  // A photo from somewhere that does not allow reading simply gets the neutral colour.
  const tone = form.tone || (images[0] && (await sampleTone(images[0]).catch(() => null))) || null;

  return saveProduct(id, {
    name: form.name.trim(),
    description: form.description.trim(),
    category_id: form.categoryId,
    price: Number(form.price),
    compare_at_price: form.priceBefore === '' ? null : Number(form.priceBefore),
    stock: Number(form.stock),
    images,
    tone,
    features: lines(form.features),
    specifications: Object.fromEntries(
      lines(form.specifications).map((line) => {
        const [key, ...value] = line.split(':');
        return [key.trim(), value.join(':').trim()];
      })
    ),
    is_featured: form.isFeatured,
    is_active: form.isActive
  });
};

const Fields = ({ form, setForm, field, checkbox }) => {
  const currency = useSettingsStore((state) => state.settings.currency);
  const { data: categories = [] } = useLoad('categories', listCategories);
  const [reading, setReading] = useState(false);
  const mainPhoto = lines(form.images)[0];

  const matchPhoto = async () => {
    setReading(true);
    try {
      const tone = await sampleTone(mainPhoto);
      setForm((current) => ({ ...current, tone }));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setReading(false);
    }
  };

  return (
    <>
      <Field label="Name" required maxLength={120} {...field('name')} />
      <Field label="Description" as="textarea" required rows={3} maxLength={4000} {...field('description')} />
      <Field label="Category" as="select" required {...field('categoryId')}>
        <option value="">Choose a category</option>
        {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
      </Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label={`Price (${currency})`} type="number" min="0" step="0.01" required {...field('price')} />
        <Field label="Before sale" type="number" min="0" step="0.01" hint="Empty if not on sale" {...field('priceBefore')} />
        <Field label="Stock" type="number" min="0" step="1" required {...field('stock')} />
      </div>
      <Field label="Photo addresses" as="textarea" rows={2} hint="One per line. The first is the main photo." {...field('images')} />
      <div>
        <p className="mb-1.5 font-semibold">Room colour</p>
        <div className="flex items-center gap-4">
          <div style={roomStyle(form.tone)} className="relative flex h-40 w-32 flex-shrink-0 items-end overflow-hidden rounded-2xl bg-room p-3 text-ink">
            {mainPhoto && <Photo src={mainPhoto} sizes="128px" className="fade-down absolute inset-x-0 top-0 h-[82%] w-full" />}
            <span className="relative text-sm font-semibold leading-tight">{form.name || 'Name'}</span>
          </div>
          <div className="space-y-2">
            <input type="color" aria-label="Room colour" value={form.tone || '#ececee'} onChange={(event) => setForm({ ...form, tone: event.target.value })} className="h-12 w-full cursor-pointer rounded-xl bg-transparent" />
            <Button variant="quiet" size="sm" disabled={!mainPhoto || reading} onClick={matchPhoto}>{reading ? 'Reading...' : 'Match the photo'}</Button>
            <p className="text-sm text-mute">The product page is painted in this. Left alone, it is matched for you.</p>
          </div>
        </div>
      </div>
      <Field label="Key features" as="textarea" rows={3} hint="One per line" {...field('features')} />
      <Field label="Specifications" as="textarea" rows={3} hint="One per line, for example Weight: 1.2 kg" {...field('specifications')} />
      <Checkbox label="Feature on the home page" {...checkbox('isFeatured')} />
      <Checkbox label="Show in the shop" {...checkbox('isActive')} />
    </>
  );
};

const Products = () => {
  const formatPrice = useFormatPrice();

  return (
    <Manager
      title="Products"
      hint="What is on sale, for how much, and how many are left."
      noun="product"
      cacheKey="admin:products"
      load={listAllProducts}
      emptyForm={emptyForm}
      toForm={toForm}
      save={save}
      remove={deleteProduct}
      deleteNote="Its reviews go too. To take it off sale instead, edit it and untick “Show in the shop”."
      describe={(product) => ({
        image: product.image,
        title: product.name,
        note: [product.category, formatPrice(product.price), product.isFeatured && 'featured', !product.isActive && 'hidden'].filter(Boolean).join(', '),
        side: product.stock === 0 ? 'Sold out' : `${product.stock} in stock`,
        warn: product.stock === 0
      })}
      Fields={Fields}
    />
  );
};

export default Products;
