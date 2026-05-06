import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Avatar from '@atlaskit/avatar';
import { draggable } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { useStore } from '../data/store';
import type { Issue } from '../data/types';
import { PRIORITIES } from '../data/types';

const PRIORITY_COLORS: Record<string, string> = {
  lowest: '#1F845A',
  low: '#22A06B',
  medium: '#F5A623',
  high: '#C9372C',
  highest: '#AE2A19',
};

export default function IssueCard({ issue }: { issue: Issue }) {
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const assignee = useStore((s) =>
    issue.assigneeId ? s.users.find((u) => u.id === issue.assigneeId) : null,
  );
  const priorityLabel = PRIORITIES.find((p) => p.value === issue.priority)?.label ?? issue.priority;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return draggable({
      element: el,
      getInitialData: () => ({ issueId: issue.id }),
      onDragStart: () => setDragging(true),
      onDrop: () => setDragging(false),
    });
  }, [issue.id]);

  return (
    <div
      ref={ref}
      onClick={() => navigate(`/issue/${issue.key}`)}
      style={{
        background: 'var(--ds-surface, #fff)',
        border: '1px solid var(--ds-border, #DFE1E6)',
        borderRadius: 4,
        padding: 12,
        marginBottom: 8,
        cursor: 'pointer',
        boxShadow: '0 1px 1px rgba(9,30,66,0.08)',
        opacity: dragging ? 0.5 : 1,
      }}
    >
      <div style={{ fontSize: 14, marginBottom: 8, color: 'var(--ds-text)' }}>
        {issue.title}
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 12,
          color: 'var(--ds-text-subtle, #44546F)',
        }}
      >
        <span style={{ fontFamily: 'monospace' }}>{issue.key}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            title={`Priority: ${priorityLabel}`}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: PRIORITY_COLORS[issue.priority],
              display: 'inline-block',
            }}
          />
          {assignee ? (
            <Avatar size="small" name={assignee.name} />
          ) : (
            <Avatar size="small" name="Unassigned" />
          )}
        </span>
      </div>
    </div>
  );
}
