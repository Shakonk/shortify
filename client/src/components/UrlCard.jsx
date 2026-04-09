import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UrlCard({ url }) {
  const navigate = useNavigate();
  const shortUrl = `http://localhost:3001/${url.shortCode}`;
  const [copied, setCopied] = useState(false);

  function copyToClipboard() {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const maxClicks = 50;
  const barPercent = Math.min(
    ((url.clickCount || 0) / maxClicks) * 100,
    100
  );

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '0.5px solid rgba(140,100,255,0.18)',
        borderRadius: 12,
        padding: '14px 18px',
        backdropFilter: 'blur(12px)',
        transition: 'border-color 0.2s, background 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor =
          'rgba(140,100,255,0.38)';
        e.currentTarget.style.background =
          'rgba(255,255,255,0.06)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor =
          'rgba(140,100,255,0.18)';
        e.currentTarget.style.background =
          'rgba(255,255,255,0.04)';
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 12,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* ✅ FIXED LINK */}
          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'block',
              fontSize: 14,
              fontWeight: 600,
              color: '#9B8FE8',
              marginBottom: 3,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
            }}
          >
            {shortUrl}
          </a>

          <div
            style={{
              fontSize: 12,
              color: 'rgba(200,180,255,0.38)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {url.originalUrl}
          </div>

          {/* Click progress bar */}
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 4,
                background: 'rgba(255,255,255,0.07)',
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: barPercent + '%',
                  height: '100%',
                  background:
                    'linear-gradient(90deg,#7F77DD,#1D9E75)',
                  borderRadius: 2,
                  transition: 'width 0.6s ease',
                }}
              />
            </div>

            <span
              style={{
                fontSize: 12,
                color: '#9B8FE8',
                fontWeight: 600,
                minWidth: 50,
              }}
            >
              {url.clickCount || 0} clicks
            </span>
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            gap: 7,
            flexShrink: 0,
            alignItems: 'center',
          }}
        >
          <button
            onClick={copyToClipboard}
            style={{
              fontSize: 12,
              padding: '6px 13px',
              borderRadius: 7,
              border: '0.5px solid rgba(200,180,255,0.2)',
              background: copied
                ? 'rgba(29,158,117,0.2)'
                : 'rgba(255,255,255,0.05)',
              color: copied
                ? 'rgba(100,220,160,0.9)'
                : 'rgba(200,180,255,0.65)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              minWidth: 55,
            }}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>

          <button
            onClick={() =>
              navigate('/analytics/' + url.shortCode)
            }
            style={{
              fontSize: 12,
              padding: '6px 13px',
              borderRadius: 7,
              border: 'none',
              background:
                'linear-gradient(135deg,#7F77DD,#534AB7)',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 500,
              boxShadow: '0 0 12px rgba(127,119,221,0.3)',
            }}
          >
            Stats
          </button>
        </div>
      </div>
    </div>
  );
}