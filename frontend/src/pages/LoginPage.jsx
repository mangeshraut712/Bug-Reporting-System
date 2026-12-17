import { demoOnly } from '../services/hosting';
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { SAMPLE_ISSUES } from '../services/demoStore';
import { Mail, Lock, ArrowRight, Circle, CheckCircle, CircleDot } from 'lucide-react';

const LoginPage = () => {
  const [sample, setSample] = useState(SAMPLE_ISSUES[0]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, enterDemo } = useAuth();
  const navigate = useNavigate();

  const openDashboard = () => {
    navigate('/dashboard');
    if (window.scrollY || window.scrollX) window.scrollTo(0, 0);
  };

  const handleDemo = () => {
    enterDemo();
    toast.success('Demo workspace ready — data stays in this browser.');
    openDashboard();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        toast.success('Login successful!');
        openDashboard();
      } else {
        toast.error('Invalid email or password');
      }
    } catch (error) {
      toast.error(error?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const sampleBoard = (
    sample && <div className="sample-board">
      <p className="flex justify-between items-center px-4 py-3 text-sm font-semibold">
        Sample issues <span className="text-xs font-medium text-slate-500">{SAMPLE_ISSUES.length} tickets</span>
      </p>
      {SAMPLE_ISSUES.map(issue => {
        const Icon = issue.status === 'closed' ? CheckCircle : issue.status === 'open' ? Circle : CircleDot;
        return (
          <button key={issue.id} type="button" aria-current={sample.id === issue.id ? 'true' : undefined}
            className="sample-ticket" onClick={() => setSample(issue)}>
            <Icon size={16} aria-hidden="true" className={issue.status === 'closed' ? 'text-emerald-700' : 'text-blue-700'} />
            <span>{issue.title}</span>
            <span className="text-xs text-slate-600 capitalize">{issue.status.replace('_', ' ')}</span>
          </button>
        );
      })}
      <div aria-live="polite" aria-atomic="true" className="sample-description">
        <p className="mb-1 font-semibold capitalize">{sample.project_name} #{sample.id} · {sample.priority} priority</p>
        <p>{sample.description}</p>
      </div>
    </div>
  );

  return (
    <div className="workspace-entry">
      <section aria-label="Sample project" className="workspace-preview">
        <h1 className="sr-only">Bug Tracker</h1>
        <p className="text-xs font-semibold tracking-widest text-blue-200 uppercase">Bug Tracker / Demo workspace</p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-2">Triage the checkout backlog.</h2>
        <p className="mt-3 text-blue-100">Assign a payment bug, change its status or leave a comment. Your changes stay in this browser.</p>
        <button type="button" onClick={handleDemo} disabled={loading}
          className="mt-5 inline-flex items-center justify-center gap-3 w-full sm:w-auto rounded-lg bg-white text-blue-900 px-5 py-3 font-semibold hover:bg-blue-50 disabled:opacity-60">
          Explore demo workspace <ArrowRight size={18} aria-hidden="true" />
        </button>
        {!demoOnly && <a className="block min-[900px]:hidden text-center py-3 underline underline-offset-4" href="#login-email">Sign in with an account</a>}
        {!demoOnly && sampleBoard}
      </section>
      {demoOnly ? (
        <section aria-labelledby="queue-title" className="min-w-0">
          <h2 id="queue-title" className="text-2xl font-semibold tracking-tight">Explore the queue</h2>
          <p className="mt-2 text-slate-600">Select a ticket to read the report. Open the workspace to try triage without an account.</p>
          {sampleBoard}
        </section>
      ) : (
      <section aria-labelledby="account-title" className="workspace-signin">
        <h2 id="account-title" className="text-2xl font-semibold tracking-tight text-slate-900">Team sign-in</h2>
        <p className="text-sm text-slate-600 mt-2 mb-6">Use your account to access your team’s projects.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} aria-hidden="true" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={20} aria-hidden="true" />
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-hidden"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">
            Register here
          </Link>
        </p>
      </section>
      )}
    </div>
  );
};

export default LoginPage;
