import { deleteArticle, listAllArticles, saveArticle } from '../../services/content';
import { longDate } from '../../utils/time';
import Field, { Checkbox } from '../ui/Field';
import Manager from './Manager';

const emptyForm = { title: '', excerpt: '', content: '', category: '', tags: '', imageUrl: '', isPublished: true };

const toForm = (article) => ({
  title: article.title,
  excerpt: article.excerpt,
  content: article.content,
  category: article.category,
  tags: article.tags.join(', '),
  imageUrl: article.image_url ?? '',
  isPublished: article.is_published
});

const save = (id, form) =>
  saveArticle(id, {
    title: form.title.trim(),
    excerpt: form.excerpt.trim(),
    content: form.content.trim(),
    category: form.category.trim(),
    tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
    image_url: form.imageUrl.trim() || null,
    is_published: form.isPublished
  });

const Fields = ({ field, checkbox }) => (
  <>
    <Field label="Title" required maxLength={200} {...field('title')} />
    <Field label="Summary" as="textarea" rows={2} required maxLength={300} {...field('excerpt')} />
    <Field
      label="Story"
      as="textarea"
      rows={12}
      required
      maxLength={50000}
      hint="## Heading, - list item, > quote, **bold**, [link](/product/wizphone-air). Linked products are shown under the story."
      {...field('content')}
    />
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Topic" required maxLength={60} {...field('category')} />
      <Field label="Tags" hint="Separate with commas" {...field('tags')} />
    </div>
    <Field label="Photo address" type="url" placeholder="https://" pattern="https://.*" title="Start with https://" maxLength={500} {...field('imageUrl')} />
    <Checkbox label="Published" {...checkbox('isPublished')} />
  </>
);

const Journal = () => (
  <Manager
    title="Journal"
    hint="Stories, guides and news. New ones carry your name."
    noun="story"
    cacheKey="admin:articles"
    load={listAllArticles}
    emptyForm={emptyForm}
    toForm={toForm}
    save={save}
    remove={deleteArticle}
    describe={(article) => ({
      image: article.image_url,
      title: article.title,
      note: `${article.author_name}, ${article.category}, ${longDate(article.published_at)}`,
      side: article.is_published ? '' : 'Draft'
    })}
    Fields={Fields}
  />
);

export default Journal;
