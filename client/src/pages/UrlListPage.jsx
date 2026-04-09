import { useState } from 'react';
import { useUrls } from '../hooks/useUrls';
import UrlCard from '../components/UrlCard';

export default function UrlListPage() {
  const { data, isLoading } = useUrls();
  const [search, setSearch] = useState('');
  const [sort,   setSort]   = useState('newest');

  const filtered = (data || [])
    .filter((u) =>
      u.originalUrl.toLowerCase().includes(search.toLowerCase()) ||
      u.shortCode.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === 'newest')  return new Date(b.createdAt) - new Date(a.createdAt);
      if (sort === 'oldest')  return new Date(a.createdAt) - new Date(b.createdAt);
      if (sort === 'clicks')  return (b.clickCount || 0) - (a.clickCount || 0);
      return 0;
    });

  const sortBtn = (val, label) => (
    <button
      onClick={() => setSort(val)}
      style={{
        fontSize:     12,
        padding:      '6px 14px',
        borderRadius: 7,
        border:       sort === val
          ? '0.5px solid rgba(127,119,221,0.5)'
          : '0.5px solid rgba(200,180,255,0.12)',
        background:   sort === val
          ? 'rgba(127,119,221,0.18)'
          : 'rgba(255,255,255,0.04)',
        color:        sort === val
          ? 'rgba(200,180,255,0.9)'
          : 'rgba(200,180,255,0.4)',
        cursor:       'pointer',
        transition:   'all 0.2s',
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ maxWidth: 680, margin: '0 auto', padding: '40px 20px 80px' }}>

      <div style={{ marginBottom: 28 }}>
        <h2 style={{
          fontSize:      24,
          fontWeight:    700,
          color:         '#fff',
          letterSpacing: -0.5,
          marginBottom:  6,
        }}>
          My links
        </h2>
        <p style={{ fontSize: 13, color: 'rgba(200,180,255,0.45)' }}>
          {data?.length || 0} links created
        </p>
      </div>

      {/* Search + sort */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search by URL or alias..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex:           1,
            minWidth:       200,
            padding:        '9px 14px',
            fontSize:       13,
            borderRadius:   9,
            border:         '0.5px solid rgba(200,180,255,0.15)',
            background:     'rgba(255,255,255,0.05)',
            color:          '#fff',
            outline:        'none',
            backdropFilter: 'blur(8px)',
          }}
        />
        <div style={{ display: 'flex', gap: 6 }}>
          {sortBtn('newest', 'Newest')}
          {sortBtn('clicks', 'Most clicked')}
          {sortBtn('oldest', 'Oldest')}
        </div>
      </div>

      {/* List */}
      {isLoading && (
        <div style={{ textAlign: 'center', color: 'rgba(200,180,255,0.4)', padding: 40 }}>
          Loading...
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div style={{
          textAlign:      'center',
          color:          'rgba(200,180,255,0.35)',
          padding:        '60px 20px',
          background:     'rgba(255,255,255,0.02)',
          border:         '0.5px solid rgba(200,180,255,0.08)',
          borderRadius:   14,
        }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>🔗</div>
          <div style={{ fontSize: 15, marginBottom: 6, color: 'rgba(200,180,255,0.6)' }}>
            No links yet
          </div>
          <div style={{ fontSize: 13 }}>
            Go to Shortener to create your first link
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map((url) => (
          <UrlCard key={url._id} url={url} />
        ))}
      </div>
    </div>
  );
}