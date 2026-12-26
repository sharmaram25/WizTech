import { db, run } from './query';

const POST =
  'id, user_id, author_name, by_team, title, caption, image_path, is_visible, like_count, comment_count, created_at, products(id, slug, name, tone, images)';

const photos = () => db().storage.from('community');

const toPost = (row) => ({
  id: row.id,
  userId: row.user_id,
  author: row.author_name,
  byTeam: row.by_team,
  title: row.title,
  caption: row.caption,
  imagePath: row.image_path,
  // Sample posts keep a full address. Members' own photos are files in our storage.
  image: row.image_path?.startsWith('https://')
    ? row.image_path
    : row.image_path && photos().getPublicUrl(row.image_path).data.publicUrl,
  isVisible: row.is_visible,
  likes: row.like_count,
  comments: row.comment_count,
  createdAt: row.created_at,
  product: row.products && { ...row.products, image: row.products.images[0] ?? null }
});

const listQuery = () => db().from('posts').select(POST).order('created_at', { ascending: false });

const list = async (query) => (await run(query)).map(toPost);

export const listPosts = (limit) => list(listQuery().eq('is_visible', true).limit(limit));
export const listPostsWithPhotos = (limit) =>
  list(listQuery().eq('is_visible', true).not('image_path', 'is', null).limit(limit));
export const listPostsAbout = (productId) => list(listQuery().eq('is_visible', true).eq('product_id', productId).limit(6));
export const listPostsBy = (userId) => list(listQuery().eq('user_id', userId));
export const listAllPosts = () => list(listQuery());

export const getPost = async (id) => {
  const row = await run(db().from('posts').select(POST).eq('id', id).maybeSingle());
  return row && toPost(row);
};

export const MAX_PHOTO_MB = 5;

export const addPost = async (userId, { title, caption, productId, photo }) => {
  let path = null;
  if (photo) {
    path = `${userId}/${crypto.randomUUID()}.${photo.type.split('/')[1]}`;
    const { error } = await photos().upload(path, photo, { contentType: photo.type, cacheControl: '31536000' });
    if (error) throw new Error(error.message);
  }
  try {
    return await run(
      db().from('posts').insert({ title, caption, image_path: path, product_id: productId || null }).select('id').single()
    );
  } catch (error) {
    if (path) await photos().remove([path]);
    throw error;
  }
};

export const deletePost = async (post) => {
  await run(db().from('posts').delete().eq('id', post.id).select('id').single());
  if (post.imagePath && !post.imagePath.startsWith('https://')) await photos().remove([post.imagePath]);
};

export const setPostVisible = (id, visible) =>
  run(db().from('posts').update({ is_visible: visible }).eq('id', id).select('id').single());

export const listMyLikes = async () =>
  new Set((await run(db().from('post_likes').select('post_id'))).map((like) => like.post_id));

export const setLike = (postId, userId, liked) => {
  const likes = db().from('post_likes');
  return run(liked ? likes.insert({ post_id: postId }) : likes.delete().eq('post_id', postId).eq('user_id', userId));
};

export const listComments = (postId) =>
  run(
    db()
      .from('comments')
      .select('id, parent_id, user_id, author_name, by_team, body, created_at')
      .eq('post_id', postId)
      .order('created_at')
  );

export const addComment = (postId, body, parentId = null) =>
  run(db().from('comments').insert({ post_id: postId, parent_id: parentId, body }));

export const deleteComment = (id) => run(db().from('comments').delete().eq('id', id).select('id').single());
