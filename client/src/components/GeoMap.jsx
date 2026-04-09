import { useEffect, useRef } from 'react';
import {
  Chart,
  BarElement,
  BarController,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { useGeo } from '../hooks/useGeo';

Chart.register(
  BarElement,
  BarController,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const COLORS = [
  '#7F77DD', '#534AB7', '#1D9E75', '#D85A30',
  '#BA7517', '#D4537E', '#3C3489', '#AFA9EC',
];

export default function GeoMap({ code }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);
  const { data, isLoading, error } = useGeo(code);

  useEffect(() => {
    if (!data || data.length === 0) return;
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const chartData = data
      .slice(0, 10)
      .map((d) => ({
        country: d._id || 'Unknown / Localhost',
        clicks:  d.clicks,
      }));

    const labels = chartData.map((d) => d.country);
    const values = chartData.map((d) => d.clicks);

    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Clicks',
            data: values,
            backgroundColor: chartData.map(
              (_, i) => COLORS[i % COLORS.length]
            ),
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0d0d1a',
            titleColor: '#aaa',
            bodyColor: '#fff',
            borderColor: '#444',
            borderWidth: 1,
            callbacks: {
              label: (ctx) => '  ' + ctx.parsed.x + ' clicks',
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              color: '#888',
              font: { size: 12 },
              stepSize: 1,
            },
            grid: { color: '#2a2a3e' },
          },
          y: {
            ticks: { color: '#ccc', font: { size: 13 } },
            grid:  { display: false },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [data]);

  if (isLoading) {
    return (
      <div style={{ padding: 40, color: '#888', textAlign: 'center' }}>
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40, color: '#e74c3c', textAlign: 'center' }}>
        Failed to load geo data: {error.message}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div style={{ padding: 40, color: '#888', textAlign: 'center' }}>
        No geographic data yet.
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + d.clicks, 0);

  return (
    <div>
      <div style={{
        width: '100%',
        height: Math.max(120, data.slice(0, 10).length * 52),
        position: 'relative',
        marginBottom: 16,
      }}>
        <canvas ref={canvasRef} />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: 8,
        marginTop: 8,
      }}>
        {data.slice(0, 10).map((d, i) => (
          <div key={i} style={{
            background: '#0d0d1a',
            border: '1px solid #2a2a3e',
            borderRadius: 8,
            padding: '10px 14px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <span style={{ fontSize: 13, color: '#ccc' }}>
              {d._id || 'Unknown / Localhost'}
            </span>
            <div style={{ textAlign: 'right' }}>
              <span style={{
                fontSize: 14,
                fontWeight: 600,
                color: COLORS[i % COLORS.length],
                display: 'block',
              }}>
                {d.clicks}
              </span>
              <span style={{ fontSize: 11, color: '#666' }}>
                {((d.clicks / total) * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <p style={{
        fontSize: 12,
        color: '#555',
        marginTop: 12,
        textAlign: 'center',
      }}>
        Note: Localhost visits show as Unknown. Deploy to see real country data.
      </p>
    </div>
  );
}