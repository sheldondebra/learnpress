import React from 'react'
import Button from './Button';
import { Link } from 'react-router-dom';
import dashboard from '/assets/Dashboard.png'


const Hero = () => {
  return (
    <div className="bg-[url(/assets/Hero.jpg)] bg-cover">
      <div className=" container mx-auto items-center flex flex-col justify-center  h-272 w-full space-y-8 pt-17">
        <h1>The free, fun, and effective way to learn a language </h1>
        <p className="text-white text-2xl">
          Learn at your own pace with lifetime access on mobile and desktop.
        </p>
        <Link to="signup">
          <Button label="Start a new course!" variant="secondary" />
        </Link>
        <img src="/assets/profiles.png" alt="users" className="w-32" />
        <p className="text-white text-2xl">
          Join thousands of students to start coding now!
        </p>
        <img src={dashboard} alt="dashboard" className="w-220" />
      </div>
    </div>
  );
}

export default Hero
