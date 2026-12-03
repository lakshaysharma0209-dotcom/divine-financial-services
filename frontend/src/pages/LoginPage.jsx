import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import MaterialIcon from '../components/common/MaterialIcon';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from || '/dashboard';

  useEffect(() => {
    document.title = 'Client Portal Sign In — Divine Financial Services';
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-section-md lg:py-section-lg bg-light-surface-container-low min-h-[calc(100vh-160px)] flex items-center">
      <div className="max-w-md w-full mx-auto px-gutter-md">
        <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-lg overflow-hidden">
          <div className="p-gutter-lg bg-gradient-to-r from-navy to-royal-blue text-light-on-primary flex items-center justify-between gap-gutter-md">
            <div>
              <span className="font-label text-label-sm text-gold uppercase tracking-wider">
                Client &amp; Advisory Portal
              </span>
              <h1 className="font-headline text-headline-md text-light-on-primary">
                Sign In to Your Account
              </h1>
            </div>
            <div className="w-11 h-11 rounded bg-light-primary-container border border-gold/40 flex items-center justify-center shrink-0">
              <MaterialIcon name="lock_open" className="text-gold text-[22px]" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
            {error && (
              <div
                role="alert"
                className="p-gutter-sm rounded bg-light-error-container text-light-on-error-container font-body text-body-sm flex items-center gap-gutter-xs"
              >
                <MaterialIcon name="error" className="text-light-error text-[18px] shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-navy">Email Address *</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-navy">Password *</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-navy text-light-on-primary font-headline text-label-lg hover:bg-royal-blue disabled:opacity-60 transition-colors"
            >
              <span>{submitting ? 'Signing In...' : 'Sign In'}</span>
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </button>

            <p className="text-center font-body text-body-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-surface-variant">
              New to Divine Financial Services?{' '}
              <Link to="/register" className="font-headline text-royal-blue hover:underline">
                Create an Account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
