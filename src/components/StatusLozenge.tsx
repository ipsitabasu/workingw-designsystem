import Lozenge from '@atlaskit/lozenge';
import type { Status } from '../data/types';
import { STATUSES } from '../data/types';

const APPEARANCE: Record<Status, React.ComponentProps<typeof Lozenge>['appearance']> = {
  todo: 'default',
  in_progress: 'inprogress',
  in_review: 'moved',
  done: 'success',
};

export default function StatusLozenge({ status }: { status: Status }) {
  const label = STATUSES.find((s) => s.value === status)?.label ?? status;
  return <Lozenge appearance={APPEARANCE[status]}>{label}</Lozenge>;
}
