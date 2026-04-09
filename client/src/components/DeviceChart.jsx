import { useEffect, useRef } from 'react';
import {
  Chart,
  ArcElement,
  PieController,
  Tooltip,
  Legend,
} from 'chart.js';
import { useDevices } from '../hooks/useDevices';

Chart.register(ArcElement, PieController, Tooltip, Legend);

const COLORS = ['#7F77DD', '#1D9E75', '#D85A30', '#BA7517', '#D4537E', '#534AB7'];

export default function DeviceChart({ code }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);
  const { data, isLoading, error } = useDevices(code);

  useEffect(() => {
    const byDevice = data?.byDevice || [];
    if (byDevice.length === 0) return;
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const labels = byDevice.map((d) => d._id || 'Unknown');
    const values = byDevice.map((d) => d.count);

    chartRef.current = new Chart(canvasRef.current, {
      type: 'pie',
      data: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: COLORS.slice(0, labels.length),
            borderColor: '#141420',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#ccc',
              font: { size: 13 },
              padding: 16,
            },
          },
          tooltip: {
            backgroundColor: '#0d0d1a',
            titleColor: '#aaa',
            bodyColor: '#fff',
            borderColor: '#444',
            borderWidth: 1,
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
        Loading chart...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40, color: '#e74c3c', textAlign: 'center' }}>
        Failed to load data: {error.message}
      </div>
    );
  }

  const byDevice  = data?.byDevice  || [];
  const byBrowser = data?.byBrowser || [];
  const byOs      = data?.byOs      || [];

  if (byDevice.length === 0) {
    return (
      <div style={{ padding: 40, color: '#888', textAlign: 'center' }}>
        No device data yet.
      </div>
    );
  }

  return (
    <div>
      <div style={{ width: '100%', height: 260, position: 'relative' }}>
        <canvas ref={canvasRef} />
      </div>

      {byBrowser.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <p style={{ color: '#888', fontSize: 13, margin: '0 0 10px' }}>
            By browser
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 8,
          }}>
            {byBrowser.map((b, i) => (
              <div key={i} style={{
                background: '#0d0d1a',
                border: '1px solid #2a2a3e',
                borderRadius: 8,
                padding: '10px 14px',
                display: 'flex',
                justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 13, color: '#ccc' }}>
                  {b._id || 'Unknown'}
                </span>
                <span style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: COLORS[i % COLORS.length],
                }}>
                  {b.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {byOs.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <p style={{ color: '#888', fontSize: 13, margin: '0 0 10px' }}>
            By OS
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 8,
          }}>
            {byOs.map((o, i) => (
              <div key={i} style={{
                background: '#0d0d1a',
                border: '1px solid #2a2a3e',
                borderRadius: 8,
                padding: '10px 14px',
                display: 'flex',
                justifyContent: 'space-between',
              }}>
                <span style={{ fontSize: 13, color: '#ccc' }}>
                  {o._id || 'Unknown'}
                </span>
                <span style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: COLORS[i % COLORS.length],
                }}>
                  {o.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}