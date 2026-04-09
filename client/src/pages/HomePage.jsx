import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ShortenForm from '../components/ShortenForm';
import { useUrls } from '../hooks/useUrls';

function StatCard({ value, label, color }) {
  return (
    <div
      style={{
        flex: 1,
        background: 'rgba(255,255,255,0.04)',
        border: '0.5px solid rgba(200,180,255,0.12)',
        borderRadius: 12,
        padding: '14px 10px',
        textAlign: 'center',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: color || '#9B8FE8',
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'rgba(200,180,255,0.5)' }}>
        {label}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [result, setResult] = useState(null);
  const navigate = useNavigate();
  const { data: urls = [] } = useUrls();

  const totalLinks = urls.length;
  const totalClicks = urls.reduce((s, u) => s + (u.clickCount || 0), 0);

  function getShortUrl(code) {
    return `http://localhost:3001/${code}`;
  }

  function handleCopy() {
    if (!result) return;
    navigator.clipboard.writeText(getShortUrl(result.shortCode));
    alert('Copied!');
  }

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 60px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px 80px',
      }}
    >
      {/* Tag pill */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(127,119,221,0.12)',
          border: '0.5px solid rgba(127,119,221,0.35)',
          borderRadius: 20,
          padding: '5px 14px',
          fontSize: 12,
          color: 'rgba(200,180,255,0.85)',
          marginBottom: 20,
        }}
      >
        ✦ Real-time analytics for every link
      </div>

      {/* Hero */}
      <h1
        style={{
          fontSize: 42,
          fontWeight: 800,
          textAlign: 'center',
          letterSpacing: -1.2,
          lineHeight: 1.15,
          marginBottom: 14,
          background:
            'linear-gradient(135deg, #fff 30%, rgba(180,160,255,0.85) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        Shorten. Share.
        <br />
        Track every click.
      </h1>

      <p
        style={{
          fontSize: 15,
          color: 'rgba(200,180,255,0.55)',
          textAlign: 'center',
          maxWidth: 420,
          lineHeight: 1.6,
          marginBottom: 36,
        }}
      >
        Powerful link analytics for marketers, developers and creators.
        See who clicks, from where, and on what device.
      </p>

      {/* Form */}
      <div
        style={{
          width: '100%',
          maxWidth: 480,
          background: 'rgba(255,255,255,0.04)',
          border: '0.5px solid rgba(200,180,255,0.14)',
          borderRadius: 18,
          padding: '28px 28px 24px',
          backdropFilter: 'blur(20px)',
          boxShadow:
            '0 24px 60px rgba(0,0,0,0.35), 0 0 0 0.5px rgba(200,180,255,0.08)',
          marginBottom: 24,
        }}
      >
        <ShortenForm onSuccess={setResult} />
      </div>

      {/* Result */}
      {result && (
        <div
          style={{
            width: '100%',
            maxWidth: 480,
            background: 'rgba(127,119,221,0.08)',
            border: '0.5px solid rgba(127,119,221,0.35)',
            borderRadius: 14,
            padding: '18px 22px',
            backdropFilter: 'blur(16px)',
            marginBottom: 24,
            boxShadow: '0 0 30px rgba(127,119,221,0.15)',
          }}
        >
          <p
            style={{
              fontSize: 11,
              color: 'rgba(200,180,255,0.5)',
              marginBottom: 6,
            }}
          >
            Your short URL is ready
          </p>

          {/* ✅ FIXED LINK */}
          <a
            href={getShortUrl(result.shortCode)}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'block',
              fontSize: 16,
              fontWeight: 600,
              color: '#B09EF0',
              marginBottom: 14,
              wordBreak: 'break-all',
              textDecoration: 'none',
            }}
          >
            {getShortUrl(result.shortCode)}
          </a>

          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={handleCopy}
              style={{
                flex: 1,
                padding: '9px',
                borderRadius: 8,
                border: '0.5px solid rgba(200,180,255,0.25)',
                background: 'rgba(255,255,255,0.06)',
                color: 'rgba(200,180,255,0.8)',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Copy link
            </button>

            <button
              onClick={() =>
                navigate('/analytics/' + result.shortCode)
              }
              style={{
                flex: 1,
                padding: '9px',
                borderRadius: 8,
                border: 'none',
                background:
                  'linear-gradient(135deg,#7F77DD,#534AB7)',
                color: '#fff',
                fontSize: 13,
                fontWeight: 500,
                cursor: 'pointer',
                boxShadow: '0 0 16px rgba(127,119,221,0.35)',
              }}
            >
              View analytics →
            </button>
          </div>
        </div>
      )}

      {/* Stats */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          width: '100%',
          maxWidth: 480,
        }}
      >
        <StatCard value={totalLinks} label="Links created" color="#9B8FE8" />
        <StatCard value={totalClicks} label="Total clicks" color="#1D9E75" />
        <StatCard value="∞" label="Free forever" color="#D85A30" />
      </div>
    </div>
  );
}