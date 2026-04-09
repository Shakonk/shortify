import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { signIn, signInWithGoogle, signInWithGithub } = useAuth();
  const navigate = useNavigate();

  const [email,      setEmail]      = useState('');
  const [password,   setPassword]   = useState('');
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState('');
  const [emailFocus, setEmailFocus] = useState(false);
  const [passFocus,  setPassFocus]  = useState(false);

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
    setLoading(true);
    try {
      await signIn(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    try {
      setError('');
      await signInWithGoogle();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGithub() {
    try {
      setError('');
      await signInWithGithub();
    } catch (err) {
      setError(err.message);
    }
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
            Welcome back
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(200,180,255,0.5)' }}>
            Sign in to your Shortify account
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

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(200,180,255,0.1)' }} />
            <span style={{ fontSize: 11, color: 'rgba(200,180,255,0.35)' }}>
              or continue with email
            </span>
            <div style={{ flex: 1, height: 1, background: 'rgba(200,180,255,0.1)' }} />
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 12 }}>
              <label style={{
                fontSize:     12,
                color:        'rgba(200,180,255,0.55)',
                display:      'block',
                marginBottom: 6,
              }}>
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setEmailFocus(true)}
                onBlur={() => setEmailFocus(false)}
                required
                style={inputStyle(emailFocus)}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{
                fontSize:     12,
                color:        'rgba(200,180,255,0.55)',
                display:      'block',
                marginBottom: 6,
              }}>
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPassFocus(true)}
                onBlur={() => setPassFocus(false)}
                required
                style={inputStyle(passFocus)}
              />
            </div>

            {error && (
              <div style={{
                marginBottom:  14,
                padding:       '10px 14px',
                borderRadius:  8,
                background:    'rgba(216,90,48,0.12)',
                border:        '0.5px solid rgba(216,90,48,0.4)',
                color:         '#F0997B',
                fontSize:      13,
                lineHeight:    1.5,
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
              {loading ? 'Signing in...' : 'Sign in →'}
            </button>
          </form>
        </div>

        <p style={{
          textAlign:  'center',
          marginTop:  20,
          fontSize:   13,
          color:      'rgba(200,180,255,0.45)',
        }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#9B8FE8', fontWeight: 500 }}>
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
}