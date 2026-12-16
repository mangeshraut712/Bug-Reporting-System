import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { asList, projectsAPI } from '../services/api';
import { firstFieldError } from '../services/formErrors';
import { toast } from 'react-toastify';
import { Plus, Folder } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';

function ProjectCount({ count, total }) {
  const summary = count ? `${count} of ${total} projects` : 'No matching projects. Try a different name or description.';
  const [announcement, setAnnouncement] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(summary), 350);
    return () => clearTimeout(timer);
  }, [summary]);
  return (
    <p className="mt-3 text-sm text-gray-600">
      <span aria-hidden="true">{summary}</span>
      <span className="sr-only" role="status">{announcement}</span>
    </p>
  );
}

const DashboardPage = () => {
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState('default');
  const searchRef = useRef(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const latestRequest = useRef(0);

  useEffect(() => {
    fetchProjects();
    return () => { latestRequest.current += 1; };
  }, []);

  const fetchProjects = async () => {
    const request = ++latestRequest.current;
    try {
      setLoading(true);
      setLoadFailed(false);
      const response = await projectsAPI.list();
      if (request === latestRequest.current) setProjects(asList(response.data));
    } catch {
      if (request === latestRequest.current) setLoadFailed(true);
    } finally {
      if (request === latestRequest.current) setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (submitting) {
      return;
    }
    try {
      setSubmitting(true);
      await projectsAPI.create(formData);
      toast.success('Project created successfully!');
      setFormData({ name: '', description: '' });
      setQuery('');
      setShowModal(false);
      fetchProjects();
    } catch (error) {
      toast.error(firstFieldError(error.response?.data, 'Failed to create project'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const term = query.trim().toLowerCase();
  const matches = projects.filter(project =>
    [project.name, project.description].some(field => String(field ?? '').toLowerCase().includes(term))
  );
  if (order === 'recent') matches.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  if (order === 'issues') matches.sort((a, b) => (b.issue_count || 0) - (a.issue_count || 0));
  if (order === 'name') matches.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
        <div className="flex flex-wrap justify-between gap-4 items-center mb-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Projects</h1>
            <p className="text-gray-600 mt-2">Open a project to filter, create, and track issues</p>
          </div>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus size={20} />
            <span>New Project</span>
          </button>
        </div>

        {loadFailed && (
          <div className="text-center py-12">
            <p role="alert" className="text-gray-900 mb-4">Could not load projects.</p>
            <button
              type="button"
              onClick={fetchProjects}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Try again
            </button>
          </div>
        )}

        {projects.length > 0 && (
          <div className="mb-6">
            <div className="flex flex-wrap gap-3">
              <input type="search" ref={searchRef} value={query}
                onChange={event => setQuery(event.target.value)} aria-label="Find a project"
                placeholder="Find a project by name or description"
                className="w-full min-w-0 grow sm:w-auto px-4 py-3 border border-gray-300 rounded-lg bg-white" />
              <select value={order} aria-label="Sort projects" onChange={event => setOrder(event.target.value)}
                className="grow sm:grow-0 border border-gray-300 rounded-lg bg-white px-3 py-3">
                <option value="default">Default order</option>
                <option value="recent">Newest first</option>
                <option value="issues">Most issues</option>
                <option value="name">Name A–Z</option>
              </select>
              {query && <button type="button" onClick={() => { setQuery(''); searchRef.current?.focus(); }}
                className="p-2 text-blue-700 font-medium">Clear search</button>}
            </div>
            <ProjectCount count={matches.length} total={projects.length} />
          </div>
        )}

        {projects.length === 0 ? (!loadFailed && (
          <div className="text-center py-12">
            <Folder className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-600 mb-6">Create your first project to get started</p>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Create Project
            </button>
          </div>
        )) : (
          <ul className="grid list-none grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {matches.map((project) => (
              <li key={project.id}>
                <Link
                  to={`/projects/${project.id}/issues`}
                  className="block h-full bg-white rounded-xl shadow-sm hover:shadow-md hover:border-blue-400 transition p-6 cursor-pointer border border-gray-200"
                >
                <div className="flex items-start justify-between mb-4">
                  <Folder className="text-blue-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 wrap-break-word">{project.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 wrap-break-word">{project.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>
                    {project.issue_count} {project.issue_count === 1 ? 'issue' : 'issues'}
                  </span>
                  <span>{new Date(project.created_at).toLocaleDateString()}</span>
                </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Create Project Modal */}
      {showModal && (
        <Modal title="Create New Project" onClose={() => setShowModal(false)}>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label htmlFor="project-name" className="block text-sm font-medium text-gray-700 mb-1">
                  Project Name
                </label>
                <input
                  id="project-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden"
                  placeholder="My Project"
                />
              </div>
              <div>
                <label htmlFor="project-description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  id="project-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden"
                  placeholder="Project description..."
                />
              </div>
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
        </Modal>
      )}
    </div>
  );
};

export default DashboardPage;
