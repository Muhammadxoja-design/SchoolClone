import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface ClassDistributionChartProps {
  data: { [key: string]: number };
}

export default function ClassDistributionChart({ data }: ClassDistributionChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    const labels = Object.keys(data).sort();
    const values = labels.map(label => data[label] || 0);

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels.map(label => `${label}-sinf`),
        datasets: [{
          label: "O'quvchilar soni",
          data: values,
          backgroundColor: "#3B82F6",
          borderRadius: 4,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  return (
    <div className="relative h-64 w-full">
      <canvas ref={chartRef} data-testid="class-distribution-chart" />
    </div>
  );
}
