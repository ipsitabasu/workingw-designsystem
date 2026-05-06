import { useState } from 'react';
import Comment, { CommentAction, CommentAuthor, CommentTime } from '@atlaskit/comment';
import Avatar from '@atlaskit/avatar';
import Button from '@atlaskit/button/new';
import TextArea from '@atlaskit/textarea';
import { useStore } from '../data/store';
import type { Issue } from '../data/types';

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString();
}

export default function CommentList({ issue }: { issue: Issue }) {
  const users = useStore((s) => s.users);
  const addComment = useStore((s) => s.addComment);
  const [draft, setDraft] = useState('');

  const currentUser = users[0];

  const handleSave = () => {
    const body = draft.trim();
    if (!body || !currentUser) return;
    addComment(issue.id, body, currentUser.id);
    setDraft('');
  };

  return (
    <div>
      <h3 style={{ fontSize: 14, marginBottom: 12 }}>Comments</h3>
      {issue.comments.length === 0 && (
        <div style={{ color: 'var(--ds-text-subtlest, #6B778C)', fontSize: 13, marginBottom: 16 }}>
          No comments yet.
        </div>
      )}
      {issue.comments.map((c) => {
        const author = users.find((u) => u.id === c.authorId);
        return (
          <Comment
            key={c.id}
            avatar={<Avatar name={author?.name ?? 'Unknown'} size="medium" />}
            author={<CommentAuthor>{author?.name ?? 'Unknown'}</CommentAuthor>}
            time={<CommentTime>{formatTime(c.createdAt)}</CommentTime>}
            content={<p style={{ margin: 0 }}>{c.body}</p>}
            actions={[<CommentAction key="reply">Reply</CommentAction>]}
          />
        );
      })}
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <TextArea
          value={draft}
          onChange={(e) => setDraft(e.currentTarget.value)}
          placeholder="Add a comment..."
          minimumRows={2}
        />
        <div>
          <Button appearance="primary" onClick={handleSave} isDisabled={!draft.trim()}>
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
