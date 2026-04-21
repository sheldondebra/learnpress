import React from 'react'
import Button from './Button';
import { Link } from 'react-router-dom';

const GetStarted = () => {
  return (
    <div className=" mx-auto container px-6 my-20">
      <div className="bg-secondary relative overflow-hidden rounded-2xl h-120.25 flex ">
        <div className="max-w-lg space-y-6 z-10 p-20">
          <h2 className="text-4xl font-bold ">
            Expand your skills & knowledge at any level.
          </h2>
          <p className="text-xl ">
            Learn at your own pace with lifetime access on mobile and desktop.
          </p>
          <Link to="signup">
            <Button label="Get Started" variant="dark" />
          </Link>
        </div>
        <div className=" w-full h-full z-0">
          <img
            src="/assets/Dashb.png"
            alt="dashbordSample"
            className="w-full h-auto relative ml-auto "
          />
        </div>
      </div>
    </div>
  );
}

export default GetStarted
