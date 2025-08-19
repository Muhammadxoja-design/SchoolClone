import React, { useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import Sidebar from "../partials/Sidebar";
import Header from "../partials/Header";
import FilterButton from "../components/DropdownFilter";
import Datepicker from "../components/Datepicker";
import { number } from "framer-motion";

const SinifPage = () => {
  let { id } = useParams();
  let id2 = id.charAt(number);
  console.log(id2);

  let classes;
  let className ;
  let classes1;
  let className1 ;
  if (id == undefined) {
    id = true;
    classes = Object.values(oquvchilar).filter((item) => item.all === id);
    className = classes.map((item) => item.classname);    
  } else {
    classes = Object.values(oquvchilar).filter((item) => item.class === id);
    className = classes.map((item) => item.classname);
  }
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 683);


  return (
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
                  Dashboard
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
            <div className="flex flex-col col-span-full sm:col-span-6 xl:col-span-4 bg-white dark:bg-gray-800 shadow-xs rounded-xl">
              <div className="px-5 pt-5">
                <header className="flex justify-between items-start mb-2">
                  <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                    {id === true ? "Barcha Siniflar" : id} - Siniflar
                  </h2>
                </header>
                <div className="flex flex-row flex-wrap text-center gap-5 justify-center pb-5">
                    {className.map((ClassName, index) => (
                      <NavLink end to={`/ClassName/${ClassName}`} key={index} className="bg-indigo-500/50 shadow-2xl text-xl fs-20 hover:bg-violet-700 text-center rounded-lg basis-1/3 md:basis-1/4 px-8 py-2 w-3xs">{ClassName}</NavLink> 
                    ))} 
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SinifPage;