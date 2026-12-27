import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useLoad } from '../../hooks/useLoad';
import { addComment, deleteComment, listComments } from '../../services/community';
import useAuthStore, { can } from '../../store/authStore';
import { confirm } from '../../utils/confirm';
import Button from '../ui/Button';
import Byline from '../ui/Byline';
import { LoadError } from '../ui/Notice';
import Skeleton from '../ui/Skeleton';

const CommentForm = ({ postId, parentId, label, autoFocus, onSaved }) => {
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await addComment(postId, body.trim(), parentId);
      setBody('');
      onSaved();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        aria-label={label}
        placeholder={label}
        required
        pattern=".*\S.*"
        maxLength={1000}
        autoFocus={autoFocus}
        value={body}
        onChange={(event) => setBody(event.target.value)}
        className="field min-w-0 flex-1"
      />
      <Button type="submit" disabled={saving}>Send</Button>
    </form>
  );
};

const Thread = ({ post, onChange }) => {
  const user = useAuthStore((state) => state.user);
  const { data: comments, error, reload } = useLoad(`comments:${post.id}`, () => listComments(post.id));
  const [replyingTo, setReplyingTo] = useState(null);

  const refresh = () => {
    setReplyingTo(null);
    reload();
    onChange();
  };

  const handleDelete = async (comment) => {
    if (!(await confirm({ title: 'Delete this comment?', text: 'Any replies to it go too.', action: 'Delete' }))) return;
    try {
      await deleteComment(comment.id);
      refresh();
    } catch (deleteError) {
      toast.error(deleteError.message);
    }
  };

  if (error) return <LoadError what="Comments" onRetry={reload} />;
  if (!comments) return <Skeleton className="h-40" />;

  const renderComment = (comment, isReply) => (
    <>
      <Byline name={comment.author_name} byTeam={comment.by_team} date={comment.created_at} small />
      <p className="mt-1.5 pl-[2.625rem]">{comment.body}</p>
      <div className="flex gap-4 pl-[2.625rem] text-sm font-semibold text-mute">
        {user && !isReply && (
          <button type="button" className="min-h-[2.75rem] hover:underline" onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}>Reply</button>
        )}
        {(comment.user_id === user?.id || can(user, 'content.manage')) && (
          <button type="button" className="min-h-[2.75rem] hover:underline" onClick={() => handleDelete(comment)}>Delete</button>
        )}
      </div>
    </>
  );

  return (
    <div>
      <ul className="space-y-4">
        {comments.filter((comment) => !comment.parent_id).map((comment) => (
          <li key={comment.id}>
            {renderComment(comment)}
            <ul className="mt-3 space-y-3 border-l-[3px] border-line pl-4 empty:hidden sm:ml-4 sm:pl-6">
              {comments.filter((reply) => reply.parent_id === comment.id).map((reply) => (
                <li key={reply.id}>{renderComment(reply, true)}</li>
              ))}
            </ul>
            {replyingTo === comment.id && (
              <div className="mt-3 pl-[2.625rem]">
                <CommentForm postId={post.id} parentId={comment.id} label={`Reply to ${comment.author_name}`} autoFocus onSaved={refresh} />
              </div>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        {user ? (
          <CommentForm postId={post.id} label="Say something nice" onSaved={refresh} />
        ) : (
          <p className="rounded-2xl bg-wash p-4">
            <Link to="/login" state={{ from: `/social?post=${post.id}` }} className="font-semibold underline underline-offset-4">Sign in</Link> to join the conversation.
          </p>
        )}
      </div>
    </div>
  );
};

export default Thread;
