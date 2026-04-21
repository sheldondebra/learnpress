import React from 'react'
import Button from './Button';
import { Link } from 'react-router-dom';

const InnerSection = () => {
  return (
    <div className="container mx-auto px-6 py-12 space-y-10 ">
      <div className="flex flex-col-reverse lg:flex-row  justify-between w-full  gap-10 items-center">
        <img src="/assets/lady1.png" alt="" width={494} />
        <div className="space-y-8 text-center lg:text-left max-w-2xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Collaborate & learn with our platform
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            We offer a wide range of language courses taught by experienced and
            qualified instructors, who are passionate about teaching and
            dedicated to helping you achieve your language goals.
          </p>
          <Link to="signup">
            <Button label="Get Started" variant="secondary" />
          </Link>
        </div>
      </div>
      <div className="flex flex-col-reverse lg:flex-row  justify-between w-full  gap-10 items-center">
        <div className="space-y-8 text-center lg:text-left max-w-2xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Collaborate & learn with our platform
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            We offer a wide range of language courses taught by experienced and
            qualified instructors, who are passionate about teaching and
            dedicated to helping you achieve your language goals.
          </p>
          <Link to="signup">
            <Button label="Get Started" variant="secondary" />
          </Link>
        </div>
        <img src="/assets/Lady2.png" alt="" width={494} />
      </div>
    </div>
  );
}

export default InnerSection
