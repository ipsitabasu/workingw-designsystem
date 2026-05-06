import { useNavigate } from 'react-router-dom';
import Modal, {
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTransition,
} from '@atlaskit/modal-dialog';
import Button from '@atlaskit/button/new';
import Form, { ErrorMessage, Field, FormFooter } from '@atlaskit/form';
import Textfield from '@atlaskit/textfield';
import TextArea from '@atlaskit/textarea';
import Select from '@atlaskit/select';
import { useStore } from '../data/store';
import { PRIORITIES, STATUSES } from '../data/types';
import type { Priority, Status } from '../data/types';

interface FormValues {
  title: string;
  description: string;
  status: { value: Status; label: string };
  priority: { value: Priority; label: string };
  assignee: { value: string; label: string } | null;
}

export default function CreateIssueModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const users = useStore((s) => s.users);
  const createIssue = useStore((s) => s.createIssue);

  const userOptions = users.map((u) => ({ value: u.id, label: u.name }));

  const handleSubmit = (values: FormValues) => {
    const issue = createIssue({
      title: values.title.trim(),
      description: values.description.trim(),
      status: values.status.value,
      priority: values.priority.value,
      assigneeId: values.assignee?.value ?? null,
    });
    onClose();
    navigate(`/issue/${issue.key}`);
  };

  return (
    <ModalTransition>
      <Modal onClose={onClose} width="medium">
        <ModalHeader>
          <ModalTitle>Create issue</ModalTitle>
        </ModalHeader>
        <Form<FormValues> onSubmit={handleSubmit}>
          {({ formProps }) => (
            <form {...formProps}>
              <ModalBody>
                <Field name="title" label="Title" isRequired defaultValue="">
                  {({ fieldProps, error }) => (
                    <>
                      <Textfield {...fieldProps} placeholder="Short summary" />
                      {error && <ErrorMessage>{error}</ErrorMessage>}
                    </>
                  )}
                </Field>
                <Field name="description" label="Description" defaultValue="">
                  {({ fieldProps }) => (
                    <TextArea
                      {...(fieldProps as unknown as React.ComponentProps<typeof TextArea>)}
                      placeholder="Add detail..."
                      minimumRows={3}
                    />
                  )}
                </Field>
                <Field<FormValues['status']>
                  name="status"
                  label="Status"
                  defaultValue={{ value: 'todo', label: 'To Do' }}
                >
                  {({ fieldProps }) => (
                    <Select {...fieldProps} options={STATUSES} />
                  )}
                </Field>
                <Field<FormValues['priority']>
                  name="priority"
                  label="Priority"
                  defaultValue={{ value: 'medium', label: 'Medium' }}
                >
                  {({ fieldProps }) => (
                    <Select {...fieldProps} options={PRIORITIES} />
                  )}
                </Field>
                <Field<FormValues['assignee']> name="assignee" label="Assignee" defaultValue={null}>
                  {({ fieldProps }) => (
                    <Select
                      {...fieldProps}
                      isClearable
                      options={userOptions}
                      placeholder="Unassigned"
                    />
                  )}
                </Field>
              </ModalBody>
              <ModalFooter>
                <FormFooter>
                  <Button appearance="subtle" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button appearance="primary" type="submit">
                    Create
                  </Button>
                </FormFooter>
              </ModalFooter>
            </form>
          )}
        </Form>
      </Modal>
    </ModalTransition>
  );
}
