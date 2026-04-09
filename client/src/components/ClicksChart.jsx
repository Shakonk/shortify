import { useEffect, useRef } from 'react';
import {
  Chart,
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { useStats } from '../hooks/useStats';

Chart.register(
  LineElement,
  PointElement,
  LineController,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler
);

export default function ClicksChart({ code }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);
  const { data, isLoading, error } = useStats(code);

  useEffect(() => {
    if (!data || data.length === 0) return;
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    const labels = data.map((d) => d._id);
    const values = data.map((d) => d.clicks);

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Clicks',
            data: values,
            borderColor: '#7F77DD',
            backgroundColor: 'rgba(127, 119, 221, 0.15)',
            borderWidth: 2.5,
            pointBackgroundColor: '#7F77DD',
            pointRadius: 5,
            pointHoverRadius: 7,
            fill: true,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#aaa', font: { size: 13 } },
          },
          tooltip: {
            backgroundColor: '#0d0d1a',
            titleColor: '#aaa',
            bodyColor: '#fff',
            borderColor: '#444',
            borderWidth: 1,
          },
        },
        scales: {
          x: {
            ticks: { color: '#888', font: { size: 12 } },
            grid:  { color: '#2a2a3e' },
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: '#888',
              font: { size: 12 },
              stepSize: 1,
            },
            grid: { color: '#2a2a3e' },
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

  if (!data || data.length === 0) {
    return (
      <div style={{ padding: 40, color: '#888', textAlign: 'center' }}>
        No click data yet. Visit your short link to generate data.
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: 280, position: 'relative' }}>
      <canvas ref={canvasRef} />
    </div>
  );
}