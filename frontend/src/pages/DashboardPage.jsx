import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { domainApi, inquiriesApi, tasksApi } from '../api/services';
import MaterialIcon from '../components/common/MaterialIcon';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/emiCalculator';

const TASK_CATEGORIES = [
  'Documentation',
  'Eligibility Review',
  'Follow-up',
  'Recovery',
  'General',
];

const INITIAL_TASK_FORM = {
  title: '',
  description: '',
  category: 'Documentation',
  priority: 'medium',
  status: 'pending',
  dueDate: '',
};

const STATUS_BADGE = {
  pending: 'bg-gold-soft text-on-gold-soft',
  in_progress: 'bg-light-secondary-container text-light-on-secondary-container',
  completed: 'bg-success-container text-on-success-container',
  in_review: 'bg-light-secondary-container text-light-on-secondary-container',
  approved: 'bg-success-container text-on-success-container',
  resolved: 'bg-success-container text-on-success-container',
  closed: 'bg-light-surface-container text-light-on-surface-variant',
};

const PRIORITY_BADGE = {
  high: 'bg-light-error-container text-light-on-error-container',
  medium: 'bg-gold-soft text-on-gold-soft',
  low: 'bg-light-surface-container text-light-on-surface-variant',
};

export default function DashboardPage() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [calculations, setCalculations] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [apiError, setApiError] = useState('');

  const [taskForm, setTaskForm] = useState(INITIAL_TASK_FORM);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [taskSaving, setTaskSaving] = useState(false);

  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.title = 'Client Portal & Tasks — Divine Financial Services';
  }, []);

  const loadPortalData = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingData(true);
    setApiError('');
    try {
      const [taskRes, inquiryRes, calcRes] = await Promise.all([
        tasksApi.list({
          status: statusFilter,
          priority: priorityFilter,
          search: searchQuery,
        }),
        inquiriesApi.list(),
        domainApi.getCalculations(),
      ]);
      setTasks(taskRes.data?.tasks || []);
      setInquiries(inquiryRes.data?.inquiries || []);
      setCalculations(calcRes.data?.calculations || []);
    } catch (err) {
      setApiError(err.message || 'Failed to load portal data.');
    } finally {
      setLoadingData(false);
    }
  }, [isAuthenticated, priorityFilter, searchQuery, statusFilter]);

  useEffect(() => {
    loadPortalData();
  }, [loadPortalData]);

  if (authLoading) {
    return (
      <div className="py-section-lg text-center font-body text-body-md text-light-on-surface-variant">
        Loading your Client Portal...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: '/dashboard' }} replace />;
  }

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    setTaskSaving(true);
    setApiError('');

    const payload = {
      ...taskForm,
      dueDate: taskForm.dueDate || null,
    };

    try {
      if (editingTaskId) {
        const res = await tasksApi.update(editingTaskId, payload);
        setTasks((prev) =>
          prev.map((item) => (item._id === editingTaskId ? res.data.task : item))
        );
        setEditingTaskId(null);
      } else {
        const res = await tasksApi.create(payload);
        setTasks((prev) => [res.data.task, ...prev]);
      }
      setTaskForm(INITIAL_TASK_FORM);
    } catch (err) {
      setApiError(err.message || 'Unable to save task.');
    } finally {
      setTaskSaving(false);
    }
  };

  const handleEditTask = (task) => {
    setEditingTaskId(task._id);
    setTaskForm({
      title: task.title,
      description: task.description || '',
      category: task.category || 'General',
      priority: task.priority || 'medium',
      status: task.status || 'pending',
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
    });
  };

  const handleToggleTaskStatus = async (task) => {
    const nextStatus =
      task.status === 'pending'
        ? 'in_progress'
        : task.status === 'in_progress'
          ? 'completed'
          : 'pending';
    try {
      const res = await tasksApi.update(task._id, { status: nextStatus });
      setTasks((prev) => prev.map((item) => (item._id === task._id ? res.data.task : item)));
    } catch (err) {
      setApiError(err.message || 'Unable to update task status.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await tasksApi.remove(taskId);
      setTasks((prev) => prev.filter((item) => item._id !== taskId));
      if (editingTaskId === taskId) {
        setEditingTaskId(null);
        setTaskForm(INITIAL_TASK_FORM);
      }
    } catch (err) {
      setApiError(err.message || 'Unable to delete task.');
    }
  };

  const handleDeleteCalculation = async (calcId) => {
    try {
      await domainApi.deleteCalculation(calcId);
      setCalculations((prev) => prev.filter((item) => item._id !== calcId));
    } catch (err) {
      setApiError(err.message || 'Unable to remove saved calculation.');
    }
  };

  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <>
      <section className="bg-gradient-to-r from-navy to-royal-blue text-light-on-primary py-section-sm border-b border-gold/30">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-gold uppercase tracking-wider">
              {user.role === 'advisor' || user.role === 'admin'
                ? 'Advisory Workspace'
                : 'Client Financial Portal'}
            </span>
            <h1 className="font-display text-headline-lg lg:text-headline-xl text-light-on-primary">
              Welcome, {user.name}
            </h1>
            <p className="font-body text-body-md text-light-on-primary-container">
              Manage your loan documentation checklist, follow-up tasks, submitted inquiries, and
              saved EMI plans.
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm">
            <Link
              to="/#loan-inquiry"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-gold text-on-gold-soft font-headline text-label-md hover:brightness-95"
            >
              <MaterialIcon name="add_circle" className="text-[18px]" />
              <span>New Loan Inquiry</span>
            </Link>
            <Link
              to="/loan-calculator"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded border border-light-on-primary-container/40 text-light-on-primary font-headline text-label-md hover:bg-light-primary-container"
            >
              <MaterialIcon name="calculate" className="text-[18px]" />
              <span>EMI Calculator</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-md bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl flex flex-col gap-gutter-xl">
          {apiError && (
            <div
              role="alert"
              className="p-gutter-md rounded-md bg-light-error-container text-light-on-error-container border border-light-error/30 flex items-center gap-gutter-sm"
            >
              <MaterialIcon name="error" className="text-light-error text-[20px]" />
              <span className="font-body text-body-sm">{apiError}</span>
            </div>
          )}

          {/* Summary Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Total Tasks
              </p>
              <p className="font-display text-headline-lg text-navy tabular-nums mt-1">
                {tasks.length}
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Completed Tasks
              </p>
              <p className="font-display text-headline-lg text-success tabular-nums mt-1">
                {completedCount}
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Loan Inquiries
              </p>
              <p className="font-display text-headline-lg text-royal-blue tabular-nums mt-1">
                {inquiries.length}
              </p>
            </div>
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Saved EMI Plans
              </p>
              <p className="font-display text-headline-lg text-gold tabular-nums mt-1">
                {calculations.length}
              </p>
            </div>
          </div>

          {/* Task Manager (Full CRUD) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <h2 className="font-headline text-title-lg text-navy mb-gutter-xs">
                {editingTaskId ? 'Update Follow-up Task' : 'Create Follow-up Task'}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mb-gutter-md">
                Track document submissions, eligibility checks, or recovery follow-ups.
              </p>

              <form onSubmit={handleTaskSubmit} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-navy">Task Title *</span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={taskForm.title}
                    onChange={(e) => setTaskForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g. Upload 6-month bank statement"
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-navy">Notes / Description</span>
                  <textarea
                    rows="2"
                    value={taskForm.description}
                    onChange={(e) => setTaskForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Optional details..."
                    className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-navy">Category</span>
                    <select
                      value={taskForm.category}
                      onChange={(e) => setTaskForm((p) => ({ ...p, category: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                    >
                      {TASK_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-navy">Priority</span>
                    <select
                      value={taskForm.priority}
                      onChange={(e) => setTaskForm((p) => ({ ...p, priority: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-navy">Status</span>
                    <select
                      value={taskForm.status}
                      onChange={(e) => setTaskForm((p) => ({ ...p, status: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-navy">Due Date</span>
                    <input
                      type="date"
                      value={taskForm.dueDate}
                      onChange={(e) => setTaskForm((p) => ({ ...p, dueDate: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm"
                    />
                  </label>
                </div>

                <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                  <button
                    type="submit"
                    disabled={taskSaving}
                    className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded bg-navy text-light-on-primary font-headline text-label-md hover:bg-royal-blue disabled:opacity-60"
                  >
                    <MaterialIcon name={editingTaskId ? 'save' : 'add_task'} className="text-[18px]" />
                    <span>{taskSaving ? 'Saving...' : editingTaskId ? 'Save Changes' : 'Add Task'}</span>
                  </button>
                  {editingTaskId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingTaskId(null);
                        setTaskForm(INITIAL_TASK_FORM);
                      }}
                      className="px-gutter-md py-2.5 rounded border border-light-outline-variant font-headline text-label-md text-navy hover:bg-light-surface-container"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="lg:col-span-7 p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-sm border-b border-light-surface-variant">
                <h2 className="font-headline text-title-lg text-navy">Your Tasks</h2>
                <div className="flex flex-wrap gap-gutter-xs">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tasks..."
                    className="px-3 py-1.5 rounded border border-light-outline-variant font-body text-body-sm"
                  />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter by status"
                    className="px-2.5 py-1.5 rounded border border-light-outline-variant font-body text-body-sm"
                  >
                    <option value="">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    aria-label="Filter by priority"
                    className="px-2.5 py-1.5 rounded border border-light-outline-variant font-body text-body-sm"
                  >
                    <option value="">All Priorities</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              {loadingData ? (
                <p className="font-body text-body-sm text-light-on-surface-variant py-4">
                  Loading tasks...
                </p>
              ) : tasks.length === 0 ? (
                <div className="p-gutter-lg rounded bg-light-surface-container-low text-center">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    No tasks found. Create your first financial follow-up task on the left.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {tasks.map((task) => (
                    <article
                      key={task._id}
                      className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-gutter-xs">
                          <h3
                            className={`font-headline text-title-md ${
                              task.status === 'completed'
                                ? 'line-through text-light-on-surface-variant'
                                : 'text-navy'
                            }`}
                          >
                            {task.title}
                          </h3>
                          <span
                            className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                              STATUS_BADGE[task.status] || ''
                            }`}
                          >
                            {task.status.replace('_', ' ')}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                              PRIORITY_BADGE[task.priority] || ''
                            }`}
                          >
                            {task.priority}
                          </span>
                        </div>
                        {task.description && (
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {task.description}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-sm text-light-on-surface-variant">
                          <span>{task.category}</span>
                          {task.dueDate && (
                            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-gutter-xs shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleTaskStatus(task)}
                          title="Cycle status"
                          className="px-2.5 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-navy hover:border-royal-blue"
                        >
                          {task.status === 'completed' ? 'Reopen' : 'Advance'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEditTask(task)}
                          aria-label={`Edit ${task.title}`}
                          className="p-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-royal-blue hover:bg-light-secondary-container"
                        >
                          <MaterialIcon name="edit" className="text-[18px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteTask(task._id)}
                          aria-label={`Delete ${task.title}`}
                          className="p-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-error hover:bg-light-error-container"
                        >
                          <MaterialIcon name="delete" className="text-[18px]" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Inquiries & Saved Calculations */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <h2 className="font-headline text-title-lg text-navy mb-gutter-md">
                Submitted Loan Inquiries
              </h2>
              {inquiries.length === 0 ? (
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  No loan inquiries submitted under your account yet.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {inquiries.map((inq) => (
                    <div
                      key={inq._id}
                      className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-gutter-md"
                    >
                      <div>
                        <p className="font-mono text-label-sm text-royal-blue">
                          {inq.referenceCode}
                        </p>
                        <p className="font-headline text-title-md text-navy">{inq.loanType}</p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {formatINR(inq.amount)} · {inq.city}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                          STATUS_BADGE[inq.status] || ''
                        }`}
                      >
                        {inq.status.replace('_', ' ')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
              <h2 className="font-headline text-title-lg text-navy mb-gutter-md">
                Saved EMI Scenarios
              </h2>
              {calculations.length === 0 ? (
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Save scenarios from the EMI Calculator to compare them here.
                </p>
              ) : (
                <div className="flex flex-col gap-gutter-sm">
                  {calculations.map((calc) => (
                    <div
                      key={calc._id}
                      className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-gutter-md"
                    >
                      <div>
                        <p className="font-headline text-title-md text-navy">{calc.loanType}</p>
                        <p className="font-mono text-body-sm text-royal-blue tabular-nums">
                          {formatINR(calc.monthlyEmi)} / mo · {calc.interestRate}% · {calc.tenureYears} Yrs
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          Principal {formatINR(calc.amount)} · Total {formatINR(calc.totalPayable)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteCalculation(calc._id)}
                        aria-label="Remove saved calculation"
                        className="p-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-error hover:bg-light-error-container"
                      >
                        <MaterialIcon name="delete" className="text-[18px]" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
