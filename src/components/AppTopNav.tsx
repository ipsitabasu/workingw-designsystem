import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AtlassianNavigation,
  PrimaryButton,
} from '@atlaskit/atlassian-navigation';
import Button from '@atlaskit/button/new';
import CreateIssueModal from './CreateIssueModal';

function ProductLogo() {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate('/board')}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '0 12px',
        font: 'inherit',
        color: 'inherit',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <span
        style={{
          width: 24,
          height: 24,
          borderRadius: 4,
          background: 'linear-gradient(135deg, #0052CC, #0065FF)',
          color: 'white',
          fontSize: 12,
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        W
      </span>
      <span style={{ fontWeight: 600, fontSize: 16 }}>WorkingW</span>
    </button>
  );
}

export default function AppTopNav() {
  const navigate = useNavigate();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <>
      <AtlassianNavigation
        label="Site"
        renderProductHome={() => <ProductLogo />}
        primaryItems={[
          <PrimaryButton key="board" onClick={() => navigate('/board')}>
            Board
          </PrimaryButton>,
          <PrimaryButton key="backlog" onClick={() => navigate('/backlog')}>
            Backlog
          </PrimaryButton>,
        ]}
        renderCreate={() => (
          <Button appearance="primary" onClick={() => setCreateOpen(true)}>
            Create
          </Button>
        )}
      />
      {createOpen && <CreateIssueModal onClose={() => setCreateOpen(false)} />}
    </>
  );
}
