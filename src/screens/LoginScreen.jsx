
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSession } from '../context/SessionContext';
import { signIn } from '../services/authService';
import { useToast } from '../components/Toast';
import { IconEmail, IconEye, IconEyeOff, IconLock, IconPersonAdd } from '../icons';

const BANNER_SRC = '/banner.png';
const LOGO_SRC = '/logo.png';

export default function LoginScreen() {
  const { setUser } = useSession();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [bannerError, setBannerError] = useState(false);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  async function onSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!email) errs.email = 'Enter your email address';
    if (!password) errs.password = 'Enter your password';
    setErrors(errs);
    if (Object.keys(errs).length) return triggerShake();

    setLoading(true);
    try {
      setUser(await signIn(email, password));
    } catch (err) {
      triggerShake();
      toast(err.message.replace('Exception: ', ''), { error: true });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="li-login-page">
      {/* ============ BANNER STAGE (left on desktop, top on mobile) ============ */}
      <section className="li-login-hero" aria-hidden="true">
        {!bannerError ? (
          <img
            src={BANNER_SRC}
            alt=""
            className="li-login-banner"
            onError={() => setBannerError(true)}
          />
        ) : (
          <div className="li-login-fallback">
            <h2>DERA GREENS</h2>
          </div>
        )}
        <div className="li-login-blend" />

        <div className="li-login-brand">
          <div className="li-brand-pill">
            <span className="li-brand-name">DERA GREENS</span>
            <span className="li-brand-sep">|</span>
            <span className="li-portal-tag">Associate Portal</span>
          </div>
        </div>
      </section>

      {/* ============ SIGN-IN PANEL ============ */}
      <main className="li-login-panel">
        <div className={`li-login-stack ${shake ? 'shake' : ''}`}>
          <form className="li-login-card" onSubmit={onSubmit} noValidate>
            <div className="li-login-head">
              <div className="li-login-logo pop-in">
                <img src={LOGO_SRC} alt="Lotus logo" />
              </div>
              <div>
                <h1 className="li-login-title">Sign in</h1>
                <p className="li-login-sub">Use your associate account to open layout maps, quotations and site visits.</p>
              </div>
            </div>

            <div className="li-login-fields">
              <div>
                <label className={`li-login-field ${errors.email ? 'has-error' : ''}`}>
                  <IconEmail size={20} />
                  <input
                    type="email"
                    autoComplete="username"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'login-email-err' : undefined}
                  />
                </label>
                {errors.email && (
                  <div className="field-error" id="login-email-err" role="alert">{errors.email}</div>
                )}
              </div>

              <div>
                <label className={`li-login-field ${errors.password ? 'has-error' : ''}`}>
                  <IconLock size={20} />
                  <input
                    type={showPass ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? 'login-pass-err' : undefined}
                  />
                  <button
                    type="button"
                    className="field-suffix"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <IconEyeOff size={20} /> : <IconEye size={20} />}
                  </button>
                </label>
                {errors.password && (
                  <div className="field-error" id="login-pass-err" role="alert">{errors.password}</div>
                )}
              </div>
            </div>

            <button className="li-login-btn" type="submit" disabled={loading}>
              {loading ? <span className="btn-spinner" aria-label="Signing in" /> : 'Sign in'}
            </button>
          </form>

          <Link to="/register" className="li-register-link">
            <IconPersonAdd size={16} />
            <span>New employee? <strong>Register here</strong></span>
          </Link>
        </div>
      </main>
    </div>
  );
}