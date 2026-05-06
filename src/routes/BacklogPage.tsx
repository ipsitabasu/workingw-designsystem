import { useNavigate } from 'react-router-dom';
import DynamicTable from '@atlaskit/dynamic-table';
import Avatar from '@atlaskit/avatar';
import StatusLozenge from '../components/StatusLozenge';
import { useStore } from '../data/store';
import { PRIORITIES } from '../data/types';

const head = {
  cells: [
    { key: 'key', content: 'Key', isSortable: true, width: 10 },
    { key: 'title', content: 'Title', isSortable: true, width: 40 },
    { key: 'status', content: 'Status', isSortable: true, width: 15 },
    { key: 'priority', content: 'Priority', isSortable: true, width: 15 },
    { key: 'assignee', content: 'Assignee', isSortable: true, width: 20 },
  ],
};

export default function BacklogPage() {
  const navigate = useNavigate();
  const issues = useStore((s) => s.issues);
  const users = useStore((s) => s.users);

  const rows = issues.map((issue) => {
    const assignee = issue.assigneeId ? users.find((u) => u.id === issue.assigneeId) : null;
    const priorityLabel = PRIORITIES.find((p) => p.value === issue.priority)?.label ?? issue.priority;
    return {
      key: issue.id,
      onClick: () => navigate(`/issue/${issue.key}`),
      cells: [
        { key: issue.key, content: <span style={{ fontFamily: 'monospace' }}>{issue.key}</span> },
        { key: issue.title, content: issue.title },
        { key: issue.status, content: <StatusLozenge status={issue.status} /> },
        { key: issue.priority, content: priorityLabel },
        {
          key: assignee?.name ?? '~unassigned',
          content: assignee ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Avatar size="small" name={assignee.name} />
              {assignee.name}
            </span>
          ) : (
            <span style={{ color: 'var(--ds-text-subtlest, #6B778C)' }}>Unassigned</span>
          ),
        },
      ],
    };
  });

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginTop: 0, marginBottom: 16 }}>Backlog</h1>
      <DynamicTable
        head={head}
        rows={rows}
        rowsPerPage={20}
        defaultPage={1}
        defaultSortKey="key"
        defaultSortOrder="ASC"
      />
    </div>
  );
}
