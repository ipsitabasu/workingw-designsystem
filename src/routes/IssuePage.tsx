import { useNavigate, useParams } from 'react-router-dom';
import InlineEdit from '@atlaskit/inline-edit';
import Textfield from '@atlaskit/textfield';
import TextArea from '@atlaskit/textarea';
import Select from '@atlaskit/select';
import Avatar from '@atlaskit/avatar';
import Button from '@atlaskit/button/new';
import EmptyState from '@atlaskit/empty-state';
import StatusLozenge from '../components/StatusLozenge';
import CommentList from '../components/CommentList';
import { useStore } from '../data/store';
import type { Priority, Status } from '../data/types';
import { PRIORITIES, STATUSES } from '../data/types';

export default function IssuePage() {
  const { key } = useParams<{ key: string }>();
  const navigate = useNavigate();
  const issue = useStore((s) => s.issues.find((i) => i.key === key));
  const users = useStore((s) => s.users);
  const updateIssue = useStore((s) => s.updateIssue);
  const deleteIssue = useStore((s) => s.deleteIssue);

  if (!issue) {
    return (
      <div style={{ padding: 24 }}>
        <EmptyState
          header="Issue not found"
          description={`No issue with key ${key}.`}
          primaryAction={
            <Button appearance="primary" onClick={() => navigate('/backlog')}>
              Back to backlog
            </Button>
          }
        />
      </div>
    );
  }

  const assignee = issue.assigneeId ? users.find((u) => u.id === issue.assigneeId) : null;
  const reporter = users.find((u) => u.id === issue.reporterId);
  const priorityLabel = PRIORITIES.find((p) => p.value === issue.priority)?.label ?? issue.priority;

  const userOptions = users.map((u) => ({ value: u.id, label: u.name }));

  return (
    <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 280px', gap: 32, maxWidth: 1200 }}>
      <div>
        <div style={{ fontFamily: 'monospace', color: 'var(--ds-text-subtle, #44546F)', fontSize: 13, marginBottom: 8 }}>
          {issue.key}
        </div>
        <InlineEdit
          defaultValue={issue.title}
          label="Title"
          hideActionButtons
          editView={({ errorMessage, ...fieldProps }) => (
            <Textfield {...fieldProps} autoFocus />
          )}
          readView={() => (
            <h1 style={{ margin: 0, fontSize: 24, lineHeight: 1.2 }}>{issue.title}</h1>
          )}
          onConfirm={(value) => updateIssue(issue.id, { title: value })}
        />
        <div style={{ marginTop: 24 }}>
          <h3 style={{ fontSize: 14, marginBottom: 8 }}>Description</h3>
          <InlineEdit
            defaultValue={issue.description}
            label="Description"
            hideActionButtons
            editView={({ errorMessage, ...fieldProps }) => (
              <TextArea
                {...(fieldProps as unknown as React.ComponentProps<typeof TextArea>)}
                minimumRows={4}
                autoFocus
              />
            )}
            readView={() => (
              <div
                style={{
                  whiteSpace: 'pre-wrap',
                  color: issue.description ? 'var(--ds-text)' : 'var(--ds-text-subtlest, #6B778C)',
                  padding: '8px 6px',
                  borderRadius: 3,
                }}
              >
                {issue.description || 'Add a description...'}
              </div>
            )}
            onConfirm={(value) => updateIssue(issue.id, { description: value })}
          />
        </div>

        <div style={{ marginTop: 32 }}>
          <CommentList issue={issue} />
        </div>
      </div>

      <aside>
        <div
          style={{
            border: '1px solid var(--ds-border, #DFE1E6)',
            borderRadius: 6,
            padding: 16,
            background: 'var(--ds-surface, #fff)',
          }}
        >
          <h3 style={{ fontSize: 12, textTransform: 'uppercase', color: 'var(--ds-text-subtle, #44546F)', margin: '0 0 12px 0', letterSpacing: 0.4 }}>
            Details
          </h3>

          <Field label="Status">
            <Select<{ value: Status; label: string }>
              value={STATUSES.find((s) => s.value === issue.status)}
              options={STATUSES}
              onChange={(opt) => opt && updateIssue(issue.id, { status: opt.value })}
            />
            <div style={{ marginTop: 6 }}>
              <StatusLozenge status={issue.status} />
            </div>
          </Field>

          <Field label="Priority">
            <Select<{ value: Priority; label: string }>
              value={PRIORITIES.find((p) => p.value === issue.priority)}
              options={PRIORITIES}
              onChange={(opt) => opt && updateIssue(issue.id, { priority: opt.value })}
            />
            <div style={{ marginTop: 6, fontSize: 13 }}>{priorityLabel}</div>
          </Field>

          <Field label="Assignee">
            <Select
              isClearable
              value={assignee ? { value: assignee.id, label: assignee.name } : null}
              options={userOptions}
              placeholder="Unassigned"
              onChange={(opt) =>
                updateIssue(issue.id, { assigneeId: opt ? opt.value : null })
              }
            />
            {assignee ? (
              <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                <Avatar size="small" name={assignee.name} />
                {assignee.name}
              </div>
            ) : null}
          </Field>

          <Field label="Reporter">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <Avatar size="small" name={reporter?.name ?? 'Unknown'} />
              {reporter?.name ?? 'Unknown'}
            </div>
          </Field>

          <div style={{ marginTop: 16, borderTop: '1px solid var(--ds-border, #DFE1E6)', paddingTop: 12 }}>
            <Button
              appearance="warning"
              onClick={() => {
                if (confirm(`Delete ${issue.key}?`)) {
                  deleteIssue(issue.id);
                  navigate('/backlog');
                }
              }}
            >
              Delete issue
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--ds-text-subtle, #44546F)',
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}
