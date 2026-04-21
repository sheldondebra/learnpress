import React from "react";
import { Outlet } from "react-router-dom";
import LeftSideBar from "./LeftSideBar";
import DashboardHeader from "./DashboardHeader";

const DashboardLayout = () => {
  return (
    <div className="flex h-screen ">
      <aside className="w-68 bg-gray-300 ">
        <LeftSideBar />
      </aside>

      <div className="flex flex-col flex-1">
        <header className="h-16 bg-white shadow-sm">
          <DashboardHeader />
        </header>

        <main className="flex flex-1 bg-gray-100">
          <div className="flex-1 p-4 overflow-y-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
