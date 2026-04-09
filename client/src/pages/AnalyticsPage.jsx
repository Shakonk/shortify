import { useParams, useNavigate } from 'react-router-dom';
import ClicksChart from '../components/ClicksChart';
import DeviceChart from '../components/DeviceChart';
import GeoMap from '../components/GeoMap';
import { useStats } from '../hooks/useStats';
import { useDevices } from '../hooks/useDevices';
import { useGeo } from '../hooks/useGeo';

function MetricCard({ value, label, color }) {
  return (
    <div
      style={{
        flex: 1,
        background: 'rgba(255,255,255,0.04)',
        border: '0.5px solid rgba(200,180,255,0.1)',
        borderRadius: 12,
        padding: '16px 14px',
        backdropFilter: 'blur(10px)',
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
      <div style={{ fontSize: 11, color: 'rgba(200,180,255,0.45)' }}>
        {label}
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '0.5px solid rgba(140,100,255,0.14)',
        borderRadius: 16,
        padding: '22px 24px',
        backdropFilter: 'blur(14px)',
        marginBottom: 16,
      }}
    >
      <h3
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: 'rgba(200,180,255,0.75)',
          marginBottom: 18,
          letterSpacing: 0.2,
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function AnalyticsPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { data: statsData = [] } = useStats(code);
  const { data: deviceData = {} } = useDevices(code);
  const { data: geoData = [] } = useGeo(code);

  const totalClicks = statsData.reduce((s, d) => s + d.clicks, 0);

  const topCountry =
    geoData.length > 0 ? geoData[0]?._id || 'Unknown' : '—';

  const topBrowser =
    deviceData?.byBrowser?.length > 0
      ? (deviceData.byBrowser[0]?._id || 'Unknown').split(' ')[0]
      : '—';

  const peakDay =
    statsData.length > 0
      ? statsData
          .reduce((a, b) => (a.clicks > b.clicks ? a : b))
          ?._id?.slice(5)
      : '—';

  return (
    <div
      style={{
        maxWidth: 820,
        margin: '0 auto',
        padding: '36px 20px 80px',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 28,
        }}
      >
        <div>
          <button
            onClick={() => navigate('/links')}
            style={{
              fontSize: 12,
              padding: '6px 14px',
              borderRadius: 7,
              border: '0.5px solid rgba(200,180,255,0.18)',
              background: 'rgba(255,255,255,0.04)',
              color: 'rgba(200,180,255,0.6)',
              cursor: 'pointer',
              marginBottom: 14,
            }}
          >
            ← Back
          </button>

          <h2
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: '#fff',
              letterSpacing: -0.5,
              marginBottom: 4,
            }}
          >
            Analytics
          </h2>

          <p style={{ fontSize: 13, color: 'rgba(200,180,255,0.45)' }}>
            Short code:{' '}
            <span style={{ color: '#9B8FE8', fontWeight: 600 }}>
              {code}
            </span>
          </p>
        </div>

        {/* ✅ FIXED LINK BUTTON */}
        <a
          href={`http://localhost:3001/${code}`}
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 12,
            padding: '8px 16px',
            borderRadius: 8,
            border: '0.5px solid rgba(127,119,221,0.35)',
            background: 'rgba(127,119,221,0.1)',
            color: '#9B8FE8',
            marginTop: 36,
            textDecoration: 'none',
            display: 'inline-block',
          }}
        >
          Open link ↗
        </a>
      </div>

      {/* Metric cards */}
      <div
        style={{
          display: 'flex',
          gap: 10,
          marginBottom: 16,
          flexWrap: 'wrap',
        }}
      >
        <MetricCard value={totalClicks} label="Total clicks" color="#9B8FE8" />
        <MetricCard value={peakDay} label="Peak day" color="#1D9E75" />
        <MetricCard value={topCountry} label="Top country" color="#D85A30" />
        <MetricCard value={topBrowser} label="Top browser" color="#BA7517" />
      </div>

      {/* Charts */}
      <Section title="Clicks over time">
        <ClicksChart code={code} />
      </Section>

      <Section title="Geographic distribution">
        <GeoMap code={code} />
      </Section>

      <Section title="Device breakdown">
        <DeviceChart code={code} />
      </Section>
    </div>
  );
}