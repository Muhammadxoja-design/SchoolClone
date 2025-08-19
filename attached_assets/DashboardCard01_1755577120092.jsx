import React, { useState, useEffect } from "react";
import LineChart from "../../charts/LineChart01";
import { chartAreaGradient } from "../../charts/ChartjsConfig";
import EditMenu from "../../components/DropdownEditMenu";
import { adjustColorOpacity, getCssVariable } from "../../utils/Utils";

function DashboardCard01() {
  const [peopleData, setPeopleData] = useState([]);
  const [year, setYear] = useState("2025");

  // Backenddan odamlarni olish
  useEffect(() => {
    fetch("http://localhost:5000/api/data") // Node.js API dan
      .then((res) => res.json())
      .then((data) => setPeopleData(data))
      .catch((err) => console.error("DB dan ma’lumot olishda xato:", err));
  }, []);

  // Grafikda ishlatiladigan umumiy sonlar
  const allpeoples = {
    2023: 2000, // agar bo‘lmasa default qo‘yilyapti
    2024: 2400,
    2025: peopleData.length,
  };

  // O‘sish yoki kamayishni hisoblash
  const foizf = (value1, value2, value3) => {
    const foizt = ((value1 - value2) / value2) * 100;
    let foiz1 = `- ${Math.abs(foizt.toFixed(0))}%`;
    let color = "red";

    if (foizt > 0) {
      foiz1 = `+ ${foizt.toFixed(0)}%`;
      color = "green";
    }

    return [foiz1, color, value3, value1];
  };

  const [foiz1, color, currentYear, value] = foizf(
    allpeoples[year],
    allpeoples[parseInt(year) - 1],
    year
  );

  return (
    <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
      <div className="px-5 pt-5">
        <header className="flex justify-between items-start mb-2">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
            Barcha O‘quvchilar
          </h2>
          <EditMenu align="right" className="relative inline-flex">
            <li onClick={() => setYear("2025")}>
              <div className="font-medium text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200 flex py-1 px-3 cursor-pointer">
                2025
              </div>
            </li>
            <li onClick={() => setYear("2024")}>
              <div className="font-medium text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200 flex py-1 px-3 cursor-pointer">
                2024
              </div>
            </li>
            <li onClick={() => setYear("2023")}>
              <div className="font-medium text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200 flex py-1 px-3 cursor-pointer">
                2023
              </div>
            </li>
          </EditMenu>
        </header>
        <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-1">
          Yillik {currentYear}
        </div>
        <div className="flex items-start">
          <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mr-2">
            {value.toLocaleString("ru-RU")}
          </div>
          <div
            className={`text-sm font-medium text-${color}-700 px-1.5 bg-${color}-500/20 rounded-full`}
          >
            {foiz1}
          </div>
        </div>
      </div>
      <div className="grow max-sm:max-h-[128px] xl:max-h-[128px]">
        <LineChart data={{ labels: [], datasets: [] }} width={389} height={128} />
      </div>
    </div>
  );
}

export default DashboardCard01;
