import { useState } from 'react';
import { shortenUrl } from '../lib/api';

export default function ShortenForm({ onSuccess }) {
  const [url,     setUrl]     = useState('');
  const [alias,   setAlias]   = useState('');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  const inputStyle = (focused) => ({
    width:        '100%',
    padding:      '12px 16px',
    fontSize:     14,
    borderRadius: 10,
    border:       focused
      ? '0.5px solid rgba(127, 119, 221, 0.7)'
      : '0.5px solid rgba(200, 180, 255, 0.15)',
    background:   'rgba(255, 255, 255, 0.05)',
    color:        '#fff',
    outline:      'none',
    backdropFilter: 'blur(8px)',
    boxShadow:    focused ? '0 0 0 3px rgba(127,119,221,0.12)' : 'none',
    transition:   'all 0.2s',
  });

  const [urlFocus,   setUrlFocus]   = useState(false);
  const [aliasFocus, setAliasFocus] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = { url };
      if (alias.trim()) payload.alias = alias.trim();
      const data = await shortenUrl(payload);
      onSuccess(data);
      setUrl('');
      setAlias('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: 10 }}>
        <input
          type="text"
          placeholder="Paste your long URL here..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onFocus={() => setUrlFocus(true)}
          onBlur={() => setUrlFocus(false)}
          required
          style={inputStyle(urlFocus)}
        />
      </div>
      <div style={{ marginBottom: 14 }}>
        <input
          type="text"
          placeholder="Custom alias (optional) — e.g. my-link"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
          onFocus={() => setAliasFocus(true)}
          onBlur={() => setAliasFocus(false)}
          style={inputStyle(aliasFocus)}
        />
      </div>

      {error && (
        <div style={{
          marginBottom:  12,
          padding:       '10px 14px',
          borderRadius:  8,
          background:    'rgba(216, 90, 48, 0.12)',
          border:        '0.5px solid rgba(216, 90, 48, 0.4)',
          color:         '#F0997B',
          fontSize:      13,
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
          border:       '0.5px solid rgba(160, 140, 255, 0.35)',
          background:   loading
            ? 'rgba(127, 119, 221, 0.4)'
            : 'linear-gradient(135deg, #7F77DD 0%, #534AB7 100%)',
          color:        '#fff',
          cursor:       loading ? 'not-allowed' : 'pointer',
          boxShadow:    loading ? 'none' : '0 0 24px rgba(127,119,221,0.4)',
          transition:   'all 0.2s',
          letterSpacing: 0.3,
        }}
      >
        {loading ? 'Shortening...' : 'Shorten URL →'}
      </button>
    </form>
  );
}