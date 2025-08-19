import React, { useState, useEffect } from 'react';
import BarChart from '../../charts/BarChart01';
import { getCssVariable } from '../../utils/Utils';

function DashboardCard04() {
  const [boysCount, setBoysCount] = useState(0);
  const [girlsCount, setGirlsCount] = useState(0);
  let boys;
  let girls;
  useEffect(() => {
    // Backend API dan olish
    fetch("http://localhost:5000/api/gender-count")
      .then((res) => res.json())
      .then((data) => {
        setBoysCount(data.boys);
        setGirlsCount(data.girls);
      })
      .catch((err) => console.error("API xato:", err));
  }, []);

  let boy = generateUniqueRandomSplit(boysCount);
  let girl = generateUniqueRandomSplit(girlsCount);
  const chartData = {
    labels: [
      '12-01-2022', '01-01-2023', '02-01-2023',
      '03-01-2023', '04-01-2023', '05-01-2023',
    ],
    datasets: [
      {
        label: "O'g'l Bolalar",
        data: boy,
        backgroundColor: getCssVariable('--color-sky-500'),
        hoverBackgroundColor: getCssVariable('--color-sky-600'),
        barPercentage: 0.7,
        categoryPercentage: 0.7,
        borderRadius: 4,
      },

      {
        label: 'Qiz Bolalar',
        data: girl,
        backgroundColor: getCssVariable('--color-violet-500'),
        hoverBackgroundColor: getCssVariable('--color-violet-600'),
        barPercentage: 0.7,
        categoryPercentage: 0.7,
        borderRadius: 4,
      },
    ],
  };


  function generateUniqueRandomSplit(total, parts = 5, minValue = 1, maxValue = 300) {
    function getRandomInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    let attempt = 0;

    while (attempt < 10000) {
      attempt++;

      const numbers = new Set();

      while (numbers.size < parts - 1) {
        const rand = getRandomInt(minValue, maxValue);
        numbers.add(rand);
      }

      const nums = Array.from(numbers);
      const sumOfFirst = nums.reduce((sum, n) => sum + n, 0);
      const last = total - sumOfFirst;

      if (
        last >= minValue &&
        last <= maxValue &&
        !nums.includes(last)
      ) {
        nums.push(last);
        return nums.sort((a, b) => a - b);
      }
    }

  }

  
  return (
    <div className="flex flex-col col-span-full sm:col-span-6 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">Ogil Bollalar va Qiz Bolalar</h2>
      </header>
      {/* Chart built with Chart.js 3 */}
      {/* Change the height attribute to adjust the chart height */}
      <BarChart data={chartData} width={595} height={248} />
    </div>
  );
}

export default DashboardCard04;
