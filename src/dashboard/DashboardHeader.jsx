import React from 'react'
import { useAuth } from '../Context/Context';

const DashboardHeader = () => {
  const {userData} = useAuth()

  
  const fullName = userData?.firstName + " "+ userData?.lastName;
  return (
    <div className="flex items-center justify-end p-4  h-14 ">
      <div className="flex gap-6 items-center">
        <div>
          <h2 className='font-bold'>{fullName}</h2>
          <p className='text-sm text-gray-500'>Learner</p>
        </div>
        <img
          src={userData?.photoURL}
          alt="logo"
          className="rounded-full w-10 h-10"
        />
      </div>
    </div>
  );
}

export default DashboardHeader
