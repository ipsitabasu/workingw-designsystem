import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { Comment, Issue, Priority, Status, User } from './types';
import { SEED_ISSUES, SEED_USERS } from './seed';

interface State {
  issues: Issue[];
  users: User[];
  nextKeyNumber: number;
}

interface Actions {
  createIssue: (input: {
    title: string;
    description: string;
    status: Status;
    priority: Priority;
    assigneeId: string | null;
  }) => Issue;
  updateIssue: (id: string, patch: Partial<Omit<Issue, 'id' | 'key' | 'comments'>>) => void;
  moveIssue: (id: string, status: Status) => void;
  addComment: (issueId: string, body: string, authorId: string) => void;
  deleteIssue: (id: string) => void;
}

export const useStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      issues: SEED_ISSUES,
      users: SEED_USERS,
      nextKeyNumber: SEED_ISSUES.length + 1,

      createIssue: (input) => {
        const now = new Date().toISOString();
        const keyNum = get().nextKeyNumber;
        const issue: Issue = {
          id: nanoid(),
          key: `WW-${keyNum}`,
          title: input.title,
          description: input.description,
          status: input.status,
          priority: input.priority,
          assigneeId: input.assigneeId,
          reporterId: get().users[0]?.id ?? '',
          comments: [],
          createdAt: now,
          updatedAt: now,
        };
        set((s) => ({ issues: [...s.issues, issue], nextKeyNumber: keyNum + 1 }));
        return issue;
      },

      updateIssue: (id, patch) => {
        set((s) => ({
          issues: s.issues.map((i) =>
            i.id === id ? { ...i, ...patch, updatedAt: new Date().toISOString() } : i,
          ),
        }));
      },

      moveIssue: (id, status) => {
        set((s) => ({
          issues: s.issues.map((i) =>
            i.id === id ? { ...i, status, updatedAt: new Date().toISOString() } : i,
          ),
        }));
      },

      addComment: (issueId, body, authorId) => {
        const comment: Comment = {
          id: nanoid(),
          authorId,
          body,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          issues: s.issues.map((i) =>
            i.id === issueId ? { ...i, comments: [...i.comments, comment] } : i,
          ),
        }));
      },

      deleteIssue: (id) => {
        set((s) => ({ issues: s.issues.filter((i) => i.id !== id) }));
      },
    }),
    { name: 'mini-jira-v1' },
  ),
);

export const selectIssueByKey = (key: string) => (s: State) =>
  s.issues.find((i) => i.key === key);

export const selectUser = (id: string | null) => (s: State) =>
  id ? s.users.find((u) => u.id === id) ?? null : null;
