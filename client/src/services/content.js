import { db, run } from './query';

// Journal --------------------------------------------------------------------------------

const TEASER = 'id, slug, title, excerpt, category, image_url, author_name, is_published, published_at';

export const listArticles = (limit = 100) =>
  run(
    db()
      .from('blog_posts')
      .select(TEASER)
      .eq('is_published', true)
      .order('published_at', { ascending: false })
      .limit(limit)
  );

export const listAllArticles = () =>
  run(db().from('blog_posts').select(`${TEASER}, content, tags`).order('published_at', { ascending: false }));

export const getArticle = (slug) =>
  run(db().from('blog_posts').select(`${TEASER}, content, tags`).eq('slug', slug).maybeSingle());

export const saveArticle = (id, values) => {
  const articles = db().from('blog_posts');
  return run((id ? articles.update(values).eq('id', id) : articles.insert(values)).select('id').single());
};

export const deleteArticle = (id) => run(db().from('blog_posts').delete().eq('id', id).select('id').single());

// Careers --------------------------------------------------------------------------------

const JOB = 'id, title, department, location, type, description, requirements, is_active, created_at';

export const listJobs = () =>
  run(db().from('jobs').select(JOB).eq('is_active', true).order('created_at', { ascending: false }));

export const listAllJobs = () => run(db().from('jobs').select(JOB).order('created_at', { ascending: false }));

export const saveJob = (id, values) => {
  const jobs = db().from('jobs');
  return run((id ? jobs.update(values).eq('id', id) : jobs.insert(values)).select('id').single());
};

export const deleteJob = (id) => run(db().from('jobs').delete().eq('id', id).select('id').single());

export const apply = async (jobId, { name, email, phone, letter, resumeUrl }) => {
  try {
    await run(
      db()
        .from('job_applications')
        .insert({ job_id: jobId, name, email, phone, cover_letter: letter, resume_url: resumeUrl || null })
    );
  } catch (error) {
    // The database accepts one application per address for each job.
    throw error.code === '23505' ? new Error('You have already applied for this job with that email address.') : error;
  }
};

export const listApplications = () =>
  run(
    db()
      .from('job_applications')
      .select('id, job_id, name, email, phone, cover_letter, resume_url, created_at')
      .order('created_at', { ascending: false })
  );

export const deleteApplication = (id) =>
  run(db().from('job_applications').delete().eq('id', id).select('id').single());
