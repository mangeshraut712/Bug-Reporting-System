import { beforeEach, describe, expect, test } from 'vitest';
import {
  demoCommentsAPI,
  demoIssuesAPI,
  demoProjectsAPI,
  disableDemoMode,
  enableDemoMode,
  isDemoMode,
} from './demoStore';

describe('demo store', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('seeds projects and filters their issues', async () => {
    expect(isDemoMode()).toBe(false);
    enableDemoMode();
    expect(isDemoMode()).toBe(true);

    const projects = await demoProjectsAPI.list();
    expect(projects.data.map((project) => project.name)).toEqual([
      'Checkout Service',
      'Mobile App',
    ]);
    expect(projects.data[0].issue_count).toBe(3);

    const critical = await demoProjectsAPI.getIssues(1, { priority: 'critical' });
    expect(critical.data).toHaveLength(1);
    expect(critical.data[0].title).toBe('Apple Pay sheet dismisses on retry');

    const search = await demoProjectsAPI.getIssues(1, { search: 'tax row' });
    expect(search.data).toHaveLength(1);
    expect(search.data[0].status).toBe('closed');
  });

  test('finds descriptions even when a saved issue has no title', async () => {
    enableDemoMode();
    const { data } = await demoIssuesAPI.createForProject(1, { title: 'Draft' });
    await demoIssuesAPI.update(data.id, { title: null, description: 'Recovered note' });
    for (const list of [demoIssuesAPI.list, (params) => demoProjectsAPI.getIssues(1, params)]) {
      const matches = await list({ search: 'recovered' });
      expect(matches.data.map((issue) => issue.id)).toEqual([data.id]);
    }
  });

  test('applies the same combined filters across global and project issue lists', async () => {
    enableDemoMode();
    for (const list of [demoIssuesAPI.list, (params) => demoProjectsAPI.getIssues(1, params)]) {
      const params = { status: 'closed', priority: 'medium', search: '  TAX row  ' };
      expect((await list(params)).data.map((issue) => issue.title))
        .toEqual(['Receipt email missing tax line']);
      expect((await list({ ...params, status: 'open' })).data).toEqual([]);
      expect((await list({ ...params, priority: 'critical' })).data).toEqual([]);
      expect((await list({ search: '   ' })).data).toEqual((await list({})).data);
      expect((await list({ status: 'closed' })).data.every((row) => row.status === 'closed')).toBe(true);
    }
  });

  test('creates a project, an issue, and a comment in the browser', async () => {
    enableDemoMode();

    const project = await demoProjectsAPI.create({
      name: 'Billing API',
      description: 'Invoices and receipts',
    });
    expect(project.data.issue_count).toBe(0);

    const issue = await demoIssuesAPI.createForProject(project.data.id, {
      title: 'Wrong tax',
      description: 'Tax is doubled',
      priority: 'high',
    });
    expect(issue.data.status).toBe('open');
    expect(issue.data.project_name).toBe('Billing API');

    const updated = await demoIssuesAPI.updateStatus(issue.data.id, 'closed');
    expect(updated.data.status).toBe('closed');

    const comment = await demoCommentsAPI.createForIssue(issue.data.id, {
      content: 'Shipped a fix',
    });
    expect(comment.data.author_email).toBe('demo@bugtracker.dev');

    const comments = await demoCommentsAPI.list({ issue_id: issue.data.id });
    expect(comments.data.map((item) => item.content)).toEqual(['Shipped a fix']);

    const stored = await demoIssuesAPI.retrieve(issue.data.id);
    expect(stored.data.comment_count).toBe(1);

    disableDemoMode();
    expect(isDemoMode()).toBe(false);
    expect(localStorage.getItem('access_token')).toBeNull();
  });

  test('deleting a project removes its issues and comments but keeps other projects intact', async () => {
    enableDemoMode();
    const other = await demoCommentsAPI.createForIssue(4, { content: 'Keep this' });

    await demoProjectsAPI.delete('1');

    expect((await demoProjectsAPI.getIssues(1)).data).toEqual([]);
    expect((await demoIssuesAPI.list()).data.map((item) => item.id)).toEqual([4]);
    expect((await demoCommentsAPI.list()).data).toEqual([other.data]);
  });

  test('deleting an issue removes only its own comments', async () => {
    enableDemoMode();

    await demoIssuesAPI.delete('1');

    expect((await demoCommentsAPI.list({ issue_id: 1 })).data).toEqual([]);
    expect((await demoCommentsAPI.list({ issue_id: 2 })).data).toHaveLength(1);
    expect((await demoProjectsAPI.retrieve(1)).data.issue_count).toBe(2);
  });

  test('reseeds a corrupt demo store instead of crashing', async () => {
    localStorage.setItem('bugtracker_demo_store', '{');
    enableDemoMode();
    const projects = await demoProjectsAPI.list();
    expect(projects.data.map((project) => project.name)).toEqual([
      'Checkout Service',
      'Mobile App',
    ]);
  });

  test('rejects an update for a project that is not in the store', async () => {
    enableDemoMode();
    await expect(demoProjectsAPI.update(999, { name: 'Nope' })).rejects.toThrow(/not found/i);
  });
});
