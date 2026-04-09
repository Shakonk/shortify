import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignupPage() {
  const { signUp, signInWithGoogle, signInWithGithub } = useAuth();

  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');
  const [success,  setSuccess]  = useState(false);

  const [f1, setF1] = useState(false);
  const [f2, setF2] = useState(false);
  const [f3, setF3] = useState(false);

  function inputStyle(focused) {
    return {
      width:          '100%',
      padding:        '12px 16px',
      fontSize:       14,
      borderRadius:   10,
      border:         focused
        ? '0.5px solid rgba(127,119,221,0.7)'
        : '0.5px solid rgba(200,180,255,0.15)',
      background:     'rgba(255,255,255,0.05)',
      color:          '#fff',
      outline:        'none',
      backdropFilter: 'blur(8px)',
      boxShadow:      focused ? '0 0 0 3px rgba(127,119,221,0.12)' : 'none',
      transition:     'all 0.2s',
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await signUp(email, password);
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    try { await signInWithGoogle(); } catch (err) { setError(err.message); }
  }

  async function handleGithub() {
    try { await signInWithGithub(); } catch (err) { setError(err.message); }
  }

  if (success) {
    return (
      <div style={{
        minHeight:      'calc(100vh - 60px)',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        '40px 20px',
      }}>
        <div style={{
          maxWidth:       420,
          width:          '100%',
          textAlign:      'center',
          background:     'rgba(29,158,117,0.08)',
          border:         '0.5px solid rgba(29,158,117,0.35)',
          borderRadius:   18,
          padding:        '40px 28px',
          backdropFilter: 'blur(20px)',
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>✉</div>
          <h2 style={{
            fontSize:     22,
            fontWeight:   700,
            color:        '#fff',
            marginBottom: 10,
          }}>
            Check your email
          </h2>
          <p style={{
            fontSize:   14,
            color:      'rgba(200,180,255,0.55)',
            lineHeight: 1.6,
          }}>
            We sent a confirmation link to{' '}
            <strong style={{ color: '#9B8FE8' }}>{email}</strong>.
            Click it to activate your account, then sign in.
          </p>
          <Link
            to="/login"
            style={{
              display:      'inline-block',
              marginTop:    24,
              padding:      '10px 28px',
              borderRadius: 8,
              background:   'linear-gradient(135deg,#7F77DD,#534AB7)',
              color:        '#fff',
              fontSize:     14,
              fontWeight:   500,
            }}
          >
            Go to login →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight:      'calc(100vh - 60px)',
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      padding:        '40px 20px',
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{
            fontSize:      28,
            fontWeight:    800,
            color:         '#fff',
            letterSpacing: -0.8,
            marginBottom:  8,
          }}>
            Create account
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(200,180,255,0.5)' }}>
            Start shortening links for free
          </p>
        </div>

        <div style={{
          background:     'rgba(255,255,255,0.04)',
          border:         '0.5px solid rgba(200,180,255,0.14)',
          borderRadius:   18,
          padding:        '28px',
          backdropFilter: 'blur(20px)',
          boxShadow:      '0 24px 60px rgba(0,0,0,0.35)',
        }}>

          <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            {[
              { label: 'Google', icon: 'G', fn: handleGoogle },
              { label: 'GitHub', icon: '◆', fn: handleGithub },
            ].map(({ label, icon, fn }) => (
              <button
                key={label}
                type="button"
                onClick={fn}
                style={{
                  flex:           1,
                  padding:        '11px',
                  fontSize:       13,
                  fontWeight:     500,
                  borderRadius:   10,
                  border:         '0.5px solid rgba(200,180,255,0.15)',
                  background:     'rgba(255,255,255,0.05)',
                  color:          '#fff',
                  cursor:         'pointer',
                  display:        'flex',
                  alignItems:     'center',
                  justifyContent: 'center',
                  gap:            8,
                  transition:     'background 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.09)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              >
                <span style={{ fontSize: 15, fontWeight: 700 }}>{icon}</span>
                {label}
              </button>
            ))}
          </div>

          <div style={{
            display:    'flex',
            alignItems: 'center',
            gap:        12,
            marginBottom: 20,
          }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(200,180,255,0.1)' }} />
            <span style={{ fontSize: 11, color: 'rgba(200,180,255,0.35)' }}>
              or continue with email
            </span>
            <div style={{ flex: 1, height: 1, background: 'rgba(200,180,255,0.1)' }} />
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 12 }}>
              <label style={{
                fontSize: 12, color: 'rgba(200,180,255,0.55)',
                display: 'block', marginBottom: 6,
              }}>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setF1(true)}
                onBlur={() => setF1(false)}
                required
                style={inputStyle(f1)}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{
                fontSize: 12, color: 'rgba(200,180,255,0.55)',
                display: 'block', marginBottom: 6,
              }}>Password</label>
              <input
                type="password"
                placeholder="Min 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setF2(true)}
                onBlur={() => setF2(false)}
                required
                style={inputStyle(f2)}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{
                fontSize: 12, color: 'rgba(200,180,255,0.55)',
                display: 'block', marginBottom: 6,
              }}>Confirm password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                onFocus={() => setF3(true)}
                onBlur={() => setF3(false)}
                required
                style={inputStyle(f3)}
              />
            </div>

            {error && (
              <div style={{
                marginBottom: 14,
                padding:      '10px 14px',
                borderRadius: 8,
                background:   'rgba(216,90,48,0.12)',
                border:       '0.5px solid rgba(216,90,48,0.4)',
                color:        '#F0997B',
                fontSize:     13,
                lineHeight:   1.5,
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width:        '100%',
                padding:      '13px',
                fontSize:     15,
                fontWeight:   600,
                borderRadius: 10,
                border:       '0.5px solid rgba(160,140,255,0.35)',
                background:   loading
                  ? 'rgba(127,119,221,0.4)'
                  : 'linear-gradient(135deg,#7F77DD 0%,#534AB7 100%)',
                color:        '#fff',
                cursor:       loading ? 'not-allowed' : 'pointer',
                boxShadow:    loading
                  ? 'none'
                  : '0 0 24px rgba(127,119,221,0.4)',
                transition:   'all 0.2s',
              }}
            >
              {loading ? 'Creating account...' : 'Create account →'}
            </button>
          </form>
        </div>

        <p style={{
          textAlign:  'center',
          marginTop:  20,
          fontSize:   13,
          color:      'rgba(200,180,255,0.45)',
        }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#9B8FE8', fontWeight: 500 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}