import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute  from './components/ProtectedRoute';
import Background      from './components/Background';
import HomePage        from './pages/HomePage';
import UrlListPage     from './pages/UrlListPage';
import AnalyticsPage   from './pages/AnalyticsPage';
import LoginPage       from './pages/LoginPage';
import SignupPage      from './pages/SignupPage';

function Navbar() {
  const location        = useLocation();
  const navigate        = useNavigate();
  const { user, signOut } = useAuth();

  function linkStyle(path) {
    const active = location.pathname === path;
    return {
      fontSize:       13,
      padding:        '5px 14px',
      borderRadius:   8,
      color:          active ? '#fff' : 'rgba(200,180,255,0.55)',
      background:     active ? 'rgba(127,119,221,0.18)' : 'transparent',
      border:         active
        ? '0.5px solid rgba(127,119,221,0.4)'
        : '0.5px solid transparent',
      textDecoration: 'none',
      transition:     'all 0.2s',
    };
  }

  async function handleSignOut() {
    try {
      await signOut();
      navigate('/login');
    } catch (err) {
      console.error('Sign out error:', err);
    }
  }

  return (
    <nav style={{
      position:            'fixed',
      top:                 0,
      left:                0,
      right:               0,
      zIndex:              100,
      display:             'flex',
      justifyContent:      'space-between',
      alignItems:          'center',
      padding:             '0 28px',
      height:              60,
      background:          'rgba(8,6,15,0.75)',
      backdropFilter:      'blur(20px)',
      WebkitBackdropFilter:'blur(20px)',
      borderBottom:        '0.5px solid rgba(140,100,255,0.18)',
    }}>

      <Link to="/" style={{
        display:        'flex',
        alignItems:     'center',
        gap:            10,
        textDecoration: 'none',
      }}>
        <div style={{
          width:          32,
          height:         32,
          borderRadius:   9,
          background:     'linear-gradient(135deg,#7F77DD,#534AB7)',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          fontSize:       16,
          boxShadow:      '0 0 12px rgba(127,119,221,0.4)',
        }}>
          ⚡
        </div>
        <span style={{
          fontSize:      16,
          fontWeight:    700,
          color:         '#fff',
          letterSpacing: -0.4,
        }}>
          Shortify
        </span>
      </Link>

      {user && (
        <div style={{ display: 'flex', gap: 6 }}>
          <Link to="/"      style={linkStyle('/')}>Shortener</Link>
          <Link to="/links" style={linkStyle('/links')}>My links</Link>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {user ? (
          <>
            <span style={{
              fontSize:     12,
              color:        'rgba(200,180,255,0.4)',
              maxWidth:     180,
              overflow:     'hidden',
              textOverflow: 'ellipsis',
              whiteSpace:   'nowrap',
            }}>
              {user.email}
            </span>
            <button
              onClick={handleSignOut}
              style={{
                fontSize:     13,
                padding:      '7px 16px',
                borderRadius: 8,
                border:       '0.5px solid rgba(200,180,255,0.2)',
                background:   'rgba(255,255,255,0.05)',
                color:        'rgba(200,180,255,0.7)',
                cursor:       'pointer',
                transition:   'all 0.2s',
              }}
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              fontSize:       13,
              padding:        '7px 16px',
              borderRadius:   8,
              border:         '0.5px solid rgba(200,180,255,0.2)',
              background:     'rgba(255,255,255,0.05)',
              color:          'rgba(200,180,255,0.7)',
              textDecoration: 'none',
              transition:     'all 0.2s',
            }}>
              Sign in
            </Link>
            <Link to="/signup" style={{
              fontSize:       13,
              padding:        '7px 18px',
              borderRadius:   8,
              background:     'linear-gradient(135deg,#7F77DD,#534AB7)',
              color:          '#fff',
              textDecoration: 'none',
              fontWeight:     500,
              boxShadow:      '0 0 16px rgba(127,119,221,0.35)',
              border:         '0.5px solid rgba(160,140,255,0.3)',
            }}>
              Sign up free
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: 60 }}>
        <Routes>
          <Route path="/login"  element={<LoginPage />}  />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/links"
            element={
              <ProtectedRoute>
                <UrlListPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/analytics/:code"
            element={
              <ProtectedRoute>
                <AnalyticsPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Background />
        <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
          <AppRoutes />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}