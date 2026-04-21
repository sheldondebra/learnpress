import React from 'react'
import { FiEdit, FiSettings, FiLogOut } from 'react-icons/fi';
import { LuBookText, LuLayoutDashboard } from 'react-icons/lu'
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/Context';

const LeftSideBar = () => {

  const {logout} = useAuth();

  const handleLogout = async () =>{
    await logout()
  }


  return (
    <div className="p-8">
      <img src="/assets/Logo.png" alt="DashboardLogo" className="mb-10" />
      <div className="flex-col gap-5 flex">
        <h3 className="text-gray-500 p-4">Menu</h3>
        <Link
          to="/dashboard"
          className="flex gap-3 items-center p-3 hover:bg-gray-950 hover:text-white rounded-2xl w-full"
        >
          <LuLayoutDashboard className="text-gray-500 text-3xl " />
          <h3 className="text-xl">Dashboard</h3>
        </Link>
        <Link to='/course' className="flex gap-3 items-center p-3 hover:bg-gray-950 hover:text-white rounded-2xl w-full">
          <LuBookText className="text-gray-500 text-3xl " />
          <h3 className="text-xl">All Courses</h3>
        </Link>
        <Link
          to="/coursebuilder"
          className="flex gap-3 items-center p-3 hover:bg-gray-950 hover:text-white rounded-2xl w-full"
        >
          <FiEdit className="text-gray-500 text-3xl " />
          <h3 className="text-xl">Course Builder</h3>
        </Link>
        <Link
          to="/settings"
          className="flex gap-3 items-center p-3 hover:bg-gray-950 hover:text-white rounded-2xl w-full"
        >
          <FiSettings className="text-gray-500 text-3xl" />
          <h3 className="text-xl">Settings</h3>
        </Link>
        <div onClick={handleLogout} className="flex gap-3 items-center p-3 hover:bg-red-600 hover:text-white rounded-2xl w-full cursor-pointer">
          <FiLogOut className="text-gray-500 text-3xl hover:text-white" />
          <h3 className="text-xl">Logout</h3>
        </div>
      </div>
    </div>
  );
}

export default LeftSideBar
