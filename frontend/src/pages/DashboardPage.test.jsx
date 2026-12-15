import { StrictMode } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import DashboardPage from './DashboardPage';
import { projectsAPI } from '../services/api';

vi.mock('../services/api', () => ({
  asList: (data) => data,
  projectsAPI: { list: vi.fn(), create: vi.fn() },
}));

beforeEach(() => {
  vi.resetAllMocks();
});

it('distinguishes a failed project request from a successful empty list', async () => {
  projectsAPI.list
    .mockRejectedValueOnce(new Error('Synthetic request failure'))
    .mockResolvedValueOnce({ data: [] });
  render(<MemoryRouter><DashboardPage /></MemoryRouter>);
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load projects.');
  expect(screen.queryByText('No projects yet')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByText('No projects yet')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(projectsAPI.list).toHaveBeenCalledTimes(2);
});

it('keeps loaded projects visible if refreshing after a create fails', async () => {
  projectsAPI.list
    .mockResolvedValueOnce({ data: [{ id: 1, name: 'Fixture project', description: 'Synthetic', issue_count: 0, created_at: '2026-01-01' }] })
    .mockRejectedValueOnce(new Error('Synthetic refresh failure'));
  projectsAPI.create.mockResolvedValueOnce({ data: { id: 2 } });
  render(<MemoryRouter><DashboardPage /></MemoryRouter>);
  expect(await screen.findByRole('link', { name: /Fixture project/ })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'New Project' }));
  fireEvent.change(screen.getByLabelText('Project Name'), { target: { value: 'Another project' } });
  fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'Synthetic' } });
  fireEvent.click(screen.getByRole('button', { name: 'Create' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load projects.');
  expect(screen.getByRole('link', { name: /Fixture project/ })).toBeInTheDocument();
});

it('ignores a stale rejection after the newer request succeeds', async () => {
  let failFirst;
  projectsAPI.list
    .mockReturnValueOnce(new Promise((_, reject) => { failFirst = reject; }))
    .mockResolvedValueOnce({ data: [] });
  render(<StrictMode><MemoryRouter><DashboardPage /></MemoryRouter></StrictMode>);
  expect(await screen.findByText('No projects yet')).toBeInTheDocument();
  await act(async () => { failFirst(new Error('late failure')); });
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByText('No projects yet')).toBeInTheDocument();
});
