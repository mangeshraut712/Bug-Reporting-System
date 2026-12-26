import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import IssueListPage from './IssueListPage';
import { projectsAPI } from '../services/api';

vi.mock('../services/api', () => ({
  asList: (data) => data,
  projectsAPI: { retrieve: vi.fn(), getIssues: vi.fn() },
  issuesAPI: { createForProject: vi.fn() },
}));

const showPage = () => render(
  <MemoryRouter initialEntries={['/projects/1/issues']}>
    <Routes><Route path="/projects/:projectId/issues" element={<IssueListPage />} /></Routes>
  </MemoryRouter>,
);
const issue = { id: 9, title: 'Synthetic open issue', description: 'Fixture', status: 'open', priority: 'medium', reporter_name: 'Example', created_at: '2026-01-01' };

beforeEach(() => {
  vi.resetAllMocks();
  projectsAPI.retrieve.mockResolvedValue({ data: { name: 'Fixture project' } });
});

it('distinguishes failed issue requests from a successful empty list and retries', async () => {
  projectsAPI.getIssues.mockRejectedValueOnce(new Error('Synthetic list failure')).mockResolvedValueOnce({ data: [] });
  showPage();
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load issues.');
  expect(screen.queryByText('No issues found')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByText('No issues found')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(projectsAPI.getIssues).toHaveBeenCalledTimes(2);
});

it('does not present stale matches when a changed filter is pending or failed', async () => {
  let fail;
  projectsAPI.getIssues.mockResolvedValueOnce({ data: [issue] })
    .mockReturnValueOnce(new Promise((_, reject) => { fail = reject; }))
    .mockResolvedValueOnce({ data: [] });
  showPage();
  expect(await screen.findByText(issue.title)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'closed' } });
  expect(screen.queryByText(issue.title)).not.toBeInTheDocument();
  expect(screen.getByText('Loading issues…')).toBeInTheDocument();
  await act(async () => fail(new Error('Synthetic filter failure')));
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load issues.');
  expect(screen.queryByText(issue.title)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByText('No issues found')).toBeInTheDocument();
  expect(projectsAPI.getIssues).toHaveBeenLastCalledWith('1', { status: 'closed', priority: '', search: '' });
});

it('displays a genuinely empty result without an error', async () => {
  projectsAPI.getIssues.mockResolvedValueOnce({ data: [] });
  showPage();
  expect(await screen.findByText('No issues found')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('ignores an older filter failure after a newer filter resolves', async () => {
  let failFirst;
  projectsAPI.getIssues.mockReturnValueOnce(new Promise((_, reject) => { failFirst = reject; }))
    .mockResolvedValueOnce({ data: [issue] });
  showPage();
  await screen.findByText('Loading issues…');
  fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'open' } });
  expect(await screen.findByText(issue.title)).toBeInTheDocument();
  await act(async () => failFirst(new Error('Late failure')));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByText(issue.title)).toBeInTheDocument();
});
