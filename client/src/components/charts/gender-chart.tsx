import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface GenderChartProps {
  maleCount: number;
  femaleCount: number;
}

export default function GenderChart({ maleCount, femaleCount }: GenderChartProps) {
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

    chartInstance.current = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["O'g'il bolalar", "Qiz bolalar"],
        datasets: [{
          data: [maleCount, femaleCount],
          backgroundColor: ["#3B82F6", "#6366F1"],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [maleCount, femaleCount]);

  return (
    <div className="relative h-64 w-full">
      <canvas ref={chartRef} data-testid="gender-chart" />
    </div>
  );
}
