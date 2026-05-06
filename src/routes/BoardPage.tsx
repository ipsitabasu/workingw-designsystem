import { useEffect, useRef, useState } from 'react';
import { dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import IssueCard from '../components/IssueCard';
import { useStore } from '../data/store';
import { STATUSES } from '../data/types';
import type { Status } from '../data/types';

function Column({ status, label }: { status: Status; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isOver, setIsOver] = useState(false);
  const issues = useStore((s) => s.issues.filter((i) => i.status === status));
  const moveIssue = useStore((s) => s.moveIssue);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return dropTargetForElements({
      element: el,
      getData: () => ({ status }),
      onDragEnter: () => setIsOver(true),
      onDragLeave: () => setIsOver(false),
      onDrop: ({ source }) => {
        setIsOver(false);
        const issueId = source.data.issueId;
        if (typeof issueId === 'string') {
          moveIssue(issueId, status);
        }
      },
    });
  }, [moveIssue, status]);

  return (
    <div
      ref={ref}
      style={{
        flex: 1,
        minWidth: 240,
        background: isOver ? 'var(--ds-background-selected, #E9F2FF)' : 'var(--ds-background-neutral, #F4F5F7)',
        borderRadius: 6,
        padding: 12,
        transition: 'background 120ms',
      }}
    >
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          textTransform: 'uppercase',
          color: 'var(--ds-text-subtle, #44546F)',
          marginBottom: 12,
          letterSpacing: 0.4,
        }}
      >
        {label} · {issues.length}
      </div>
      {issues.length === 0 ? (
        <div
          style={{
            fontSize: 13,
            color: 'var(--ds-text-subtlest, #6B778C)',
            textAlign: 'center',
            padding: '32px 8px',
          }}
        >
          Drop issues here
        </div>
      ) : (
        issues.map((i) => <IssueCard key={i.id} issue={i} />)
      )}
    </div>
  );
}

export default function BoardPage() {
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginTop: 0, marginBottom: 16 }}>Board</h1>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        {STATUSES.map((s) => (
          <Column key={s.value} status={s.value} label={s.label} />
        ))}
      </div>
    </div>
  );
}
