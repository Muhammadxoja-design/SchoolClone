import React, { useState, useEffect } from "react";
import { NavLink, useParams } from "react-router-dom";
import LineChart from "../charts/LineChart01";
import { chartAreaGradient } from "../charts/ChartjsConfig";
import { adjustColorOpacity, getCssVariable } from "../utils/Utils";
import EditMenu from "../components/DropdownEditMenu";
import Sidebar from "../partials/Sidebar";
import BarChart from "../charts/BarChart01";
import Header from "../partials/Header";
import FilterButton from "../components/DropdownFilter";
import Datepicker from "../components/Datepicker";
import Img from "../images/rasm.jpg";

const ClassNameMe = () => {
  const { id } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 683);
  const studentsme = studentData;
  const match = id.match(/^(\d+)([A-Z])$/i);

  let num = match ? match[1] : null;
  let letter = match ? match[2] : null;
  let full = match ? `${num}-${letter}` : "Noto‘g‘ri format";

  let day = "bugun";
  function DashboardCard01() {
    const chartData = {
      labels: [
        "12-01-2022",
        "01-01-2023",
        "02-01-2023",
        "03-01-2023",
        "04-01-2023",
        "05-01-2023",
        "06-01-2023",
        "07-01-2023",
        "08-01-2023",
        "09-01-2023",
        "10-01-2023",
        "11-01-2023",
        "12-01-2023",
        "01-01-2024",
        "02-01-2024",
        "03-01-2024",
        "04-01-2024",
        "05-01-2024",
        "06-01-2024",
        "07-01-2024",
        "08-01-2024",
        "09-01-2024",
        "10-01-2024",
        "11-01-2024",
        "12-01-2024",
        "01-01-2025",
      ],
      datasets: [
        // Indigo line
        {
          data: [
            32, 61, 61, 54, 54, 54, 34, 34, 54, 32, 54, 60, 31, 12, 14, 35, 11,
            11, 16, 23, 34, 52, 42, 62, 40, 52,
          ],
          fill: true,
          backgroundColor: function (context) {
            const chart = context.chart;
            const { ctx, chartArea } = chart;
            return chartAreaGradient(ctx, chartArea, [
              {
                stop: 0,
                color: adjustColorOpacity(
                  getCssVariable("--color-violet-500"),
                  0
                ),
              },
              {
                stop: 1,
                color: adjustColorOpacity(
                  getCssVariable("--color-violet-500"),
                  0.2
                ),
              },
            ]);
          },
          borderColor: getCssVariable("--color-violet-500"),
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 3,
          pointBackgroundColor: getCssVariable("--color-violet-500"),
          pointHoverBackgroundColor: getCssVariable("--color-violet-500"),
          pointBorderWidth: 0,
          pointHoverBorderWidth: 0,
          clip: 20,
          tension: 0.2,
        },
        // Gray line
        {
          data: [
            32, 52, 32, 44, 44, 34, 24, 34, 34, 34, 24, 34, 24, 23, 14, 31, 34,
            25, 34, 22, 22, 22, 22, 34, 32, 42,
          ],
          borderColor: adjustColorOpacity(
            getCssVariable("--color-gray-500"),
            0.25
          ),
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 3,
          pointBackgroundColor: adjustColorOpacity(
            getCssVariable("--color-gray-500"),
            0.25
          ),
          pointHoverBackgroundColor: adjustColorOpacity(
            getCssVariable("--color-gray-500"),
            0.25
          ),
          pointBorderWidth: 0,
          pointHoverBorderWidth: 0,
          clip: 20,
          tension: 0.2,
        },
      ],
    };

      useEffect(() => {
        fetch("http://localhost:5000/api/data") // Node.js API dan
          .then((res) => res.json())
          .then((data) => setPeopleData(data))
          .catch((err) => console.error("DB dan ma’lumot olishda xato:", err));
      }, []);
    

    const allPeoples = Object.values(studentData).flatMap((classItem) =>
      Object.entries(classItem)
        .filter(([key]) => !isNaN(key))
        .map(([_, name]) => name)
    );

    const classStudents = Object.entries(studentData[full])
      .filter(([key]) => !isNaN(key))
      .map(([_, name]) => name);

    let classme = {
      2023: 30,
      2024: 32,
      2025: classStudents.length,
    };

    const [year, setYear] = useState("2025");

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
      classme[year],
      classme[parseInt(year) - 1],
      year
    );

    return (
      <>
        <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
          <div className="px-5 pt-5">
            <header className="flex justify-between items-start mb-2">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                {full} Sinif O'quvchilari
              </h2>
              {/* Menu button */}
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
                <li onClick={() => setYear("2025")}>
                  <div className="font-medium text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200 flex py-1 px-3 cursor-pointer">
                    Shu Yili
                  </div>
                </li>
              </EditMenu>
            </header>
            <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-1">
              Ylillik {currentYear}
            </div>
            <div className="flex items-start">
              <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mr-2">
                {value.toLocaleString("ru-RU")}
              </div>
              <div
                className={`text-sm font-medium text-${color}-700 px-1.5 bg-${color}-500/20 rounded-full`}
              >
                {foiz1.toLocaleString("ru-RU")}
              </div>
            </div>
          </div>
          {/* Chart built with Chart.js 3 */}
          <div className="grow max-sm:max-h-[128px] xl:max-h-[128px]">
            {/* Change the height attribute to adjust the chart height */}
            <LineChart data={chartData} width={389} height={128} />
          </div>
        </div>
      </>
    );
  }

  function DashboardCard02() {
    function separateStudentsByGender(classObj) {
      const boys = [];
      const girls = [];
      const others = [];
      const teacher = classObj?.Teacher || "O'qituvchi nomi yo'q";

      for (const key in classObj) {
        if (key === "Teacher") continue;

        const name = classObj[key];
        if (typeof name !== "string") continue;

        if (name.includes("O`G`LI") || name.endsWith("VICH")) {
          boys.push(name);
        } else if (name.includes("QIZI") || name.endsWith("VNA")) {
          girls.push(name);
        } else {
          others.push(name);
        }
      }

      return { teacher, boys, girls, others };
    }

    function generateUniqueRandomSplit(
      total,
      parts = 2,
      minValue = 4,
      maxValue = 40
    ) {
      if (total < minValue * parts || total > maxValue * parts) {
        throw new Error(
          "Total qiymat minValue * parts va maxValue * parts oralig'ida bo'lishi kerak"
        );
      }

      const getRandomInt = (min, max) =>
        Math.floor(Math.random() * (max - min + 1)) + min;

      const partsArr = Array(parts).fill(minValue);
      let remaining = total - minValue * parts;

      while (remaining > 0) {
        for (let i = 0; i < parts; i++) {
          if (remaining <= 0) break;

          const maxAdd = maxValue - partsArr[i];
          if (maxAdd <= 0) continue;

          const add = getRandomInt(0, Math.min(maxAdd, remaining));
          partsArr[i] += add;
          remaining -= add;
        }
      }

      return partsArr.sort((a, b) => a - b);
    }

    const separated = separateStudentsByGender(studentData[full]);

    const boysCount = separated.boys.length;
    const girlsCount = separated.girls.length;

    const boyData = generateUniqueRandomSplit(boysCount);
    const girlData = generateUniqueRandomSplit(girlsCount);

    const chartData = {
      labels: ["12-01-2022", "01-01-2023", "02-01-2023"],
      datasets: [
        {
          label: "O'g'il Bolalar",
          data: boyData,
          backgroundColor: getCssVariable("--color-sky-500"),
          hoverBackgroundColor: getCssVariable("--color-sky-600"),
          barPercentage: 0.7,
          categoryPercentage: 0.7,
          borderRadius: 4,
        },
        {
          label: "Qiz Bolalar",
          data: girlData,
          backgroundColor: getCssVariable("--color-violet-500"),
          hoverBackgroundColor: getCssVariable("--color-violet-600"),
          barPercentage: 0.7,
          categoryPercentage: 0.7,
          borderRadius: 4,
        },
      ],
    };
    return (
      <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
        <BarChart data={chartData} width={595} height={150} />
      </div>
    );
  }

  function DashboardCard03() {
    const chartData = {
      labels: [
        "12-01-2022",
        "01-01-2023",
        "02-01-2023",
        "03-01-2023",
        "04-01-2023",
        "05-01-2023",
        "06-01-2023",
        "07-01-2023",
        "08-01-2023",
        "09-01-2023",
        "10-01-2023",
        "11-01-2023",
        "12-01-2023",
        "01-01-2024",
        "02-01-2024",
        "03-01-2024",
        "04-01-2024",
        "05-01-2024",
        "06-01-2024",
        "07-01-2024",
        "08-01-2024",
        "09-01-2024",
        "10-01-2024",
        "11-01-2024",
        "12-01-2024",
        "01-01-2025",
      ],
      datasets: [
        // Indigo line
        {
          data: [
            540, 466, 540, 466, 385, 432, 334, 334, 289, 289, 200, 289, 222,
            289, 289, 403, 554, 304, 289, 270, 134, 270, 829, 344, 388, 364,
          ],
          fill: true,
          backgroundColor: function (context) {
            const chart = context.chart;
            const { ctx, chartArea } = chart;
            return chartAreaGradient(ctx, chartArea, [
              {
                stop: 0,
                color: adjustColorOpacity(
                  getCssVariable("--color-violet-500"),
                  0
                ),
              },
              {
                stop: 1,
                color: adjustColorOpacity(
                  getCssVariable("--color-violet-500"),
                  0.2
                ),
              },
            ]);
          },
          borderColor: getCssVariable("--color-violet-500"),
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 3,
          pointBackgroundColor: getCssVariable("--color-violet-500"),
          pointHoverBackgroundColor: getCssVariable("--color-violet-500"),
          pointBorderWidth: 0,
          pointHoverBorderWidth: 0,
          clip: 20,
          tension: 0.2,
        },
        // Gray line
        {
          data: [
            689, 562, 477, 477, 477, 477, 458, 314, 430, 378, 430, 498, 642,
            350, 145, 145, 354, 260, 188, 188, 300, 300, 282, 364, 660, 554,
          ],
          borderColor: adjustColorOpacity(
            getCssVariable("--color-gray-500"),
            0.25
          ),
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 3,
          pointBackgroundColor: adjustColorOpacity(
            getCssVariable("--color-gray-500"),
            0.25
          ),
          pointHoverBackgroundColor: adjustColorOpacity(
            getCssVariable("--color-gray-500"),
            0.25
          ),
          pointBorderWidth: 0,
          pointHoverBorderWidth: 0,
          clip: 20,
          tension: 0.2,
        },
      ],
    };
    let number = 40;
    let random = Math.floor(Math.random() * 100);
    const foizf = (value1, value2) => {
      const foizt = ((value2 - value1) / value1) * 100;
      let foiz1 = `- ${Math.abs(foizt.toFixed(0))}%`;
      let color = "red";

      if (foizt > 0) {
        foiz1 = `+ ${foizt.toFixed(0)}%`;
        color = "green";
      }

      return [foiz1, color];
    };

    let [num, color] = foizf(number, random);
    return (
      <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
        <div className="px-5 pt-5">
          <header className="flex justify-between items-start mb-2">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
              Kop Kelmagan O'quvchilar
            </h2>
            {/* Menu button */}
            <EditMenu align="right" className="relative inline-flex">
              <li>
                <NavLink
                  className="font-medium text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200 flex py-1 px-3"
                  to=""
                >
                  Shu Hafta
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="font-medium text-sm text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200 flex py-1 px-3"
                  to=""
                >
                  Shu Oy
                </NavLink>
              </li>
            </EditMenu>
          </header>
          <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-1">
            Sales
          </div>
          <div className="flex items-start">
            <div className="text-3xl font-bold text-gray-800 dark:text-gray-100 mr-2">
              {random}
            </div>
            <div
              className={`text-sm font-medium text-${color}-700 px-1.5 bg-${color}-500/20 rounded-full`}
            >
              {num}
            </div>
          </div>
        </div>
        {/* Chart built with Chart.js 3 */}
        <div className="grow max-sm:max-h-[128px] xl:max-h-[128px]">
          {/* Change the height attribute to adjust the chart height */}
          <LineChart data={chartData} width={389} height={128} />
        </div>
      </div>
    );
  }

  function DashboardCard4() {
    const classData = studentsme[full];

    const students = Object.entries(classData)
      .filter(([key]) => !isNaN(key))
      .map(([id, name]) => ({
        id,
        name,
        location: "🇺🇿",
        hour: '6',
        image: "../images/Img.jpg",
      }));
    return (
      <div className="col-span-full xl:col-span-12 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
        <header className="px-5 py-4 border-b border-gray-100 dark:border-gray-700/60">
          <h2 className="font-semibold text-gray-800 dark:text-gray-100">
            {full} sinfi o‘quvchilari — Ustoz: {classData.Teacher}
          </h2>
        </header>
        <div className="p-3">
          <div className="overflow-x-auto">
            <table className="table-auto w-full">
              <thead className="text-xs font-semibold uppercase text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="p-2 whitespace-nowrap">
                    <div className="font-semibold text-left">F.I.Sh</div>
                  </th>
                  <th className="p-2 whitespace-nowrap">
                    <div className="font-semibold text-center">Davlat</div>
                  </th>
                  <th className="p-2 whitespace-nowrap">
                    <div className="font-semibold text-center">{day} davomati</div>
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-gray-100 dark:divide-gray-700/60">
                {students.map((student) => (
                  <tr key={student.id}>
                    <td className="p-2 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 shrink-0 mr-2 sm:mr-3">
                          <div
                            className="rounded-full"
                            style={{
                              width: "40px",
                              height: "40px",
                              backgroundImage: `url(${Img})`,
                              backgroundPosition: "center",
                              backgroundSize: "cover",
                            }}
                          ></div>
                        </div>
                        <div className="font-medium text-gray-800 dark:text-gray-100">
                          {student.name}
                        </div>
                      </div>
                    </td>
                    <td className="p-2 whitespace-nowrap">
                      <div className="text-lg text-center">
                        {student.location}
                      </div>
                    </td>
                    <td className="p-2 whitespace-nowrap">
                      <div className="text-lg text-center">
                        {student.hour} soat darsda
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Content area */}
        <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
          {/*  Site header */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

          <main className="grow">
            <div className="px-4 sm:px-6 lg:px-8 py-8 w-full max-w-9xl mx-auto">
              {/* Dashboard actions */}
              <div className="sm:flex sm:justify-between sm:items-center mb-8">
                {/* Left: Title */}
                <div className="mb-4 sm:mb-0">
                  <h1 className="text-2xl md:text-3xl text-gray-800 dark:text-gray-100 font-bold">
                    {id} - Sinif Statistikasi
                  </h1>
                </div>

                {/* Right: Actions */}
                <div className="grid grid-flow-col sm:auto-cols-max justify-start sm:justify-end gap-2">
                  {/* Filter button */}
                  <FilterButton align="right" />
                  {/* Datepicker built with React Day Picker */}
                  <Datepicker align="right" />
                  {/* Add view button */}
                  <button className="btn bg-gray-900 text-gray-100 hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-800 dark:hover:bg-white">
                    <svg
                      className="fill-current shrink-0 xs:hidden"
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                    >
                      <path d="M15 7H9V1c0-.6-.4-1-1-1S7 .4 7 1v6H1c-.6 0-1 .4-1 1s.4 1 1 1h6v6c0 .6.4 1 1 1s1-.4 1-1V9h6c.6 0 1-.4 1-1s-.4-1-1-1z" />
                    </svg>
                    <span className="max-xs:sr-only">Add View</span>
                  </button>
                </div>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-12 justify-around items-center gap-6">
                <DashboardCard01 />
                <DashboardCard03 />
                <DashboardCard02 />
                <DashboardCard4 />
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default ClassNameMe;