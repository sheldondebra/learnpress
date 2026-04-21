import React from 'react'
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="w-full items-center container mx-auto justify-center flex flex-col  p-20">
      <div>
        <img src="/assets/smallteam.jpg" alt="signup Team" className="w-200" />
      </div>
      <h2 className='md:text-6xl text-4xl font-semibold text-gray-800"'>
        Page Not Found
      </h2>
      <div class="h-px w-80 rounded bg-linear-to-r from-gray-400 to-gray-800 my-5 md:my-7"></div>
      <p className="text-base mt-4 mb-6 text-gray-500">
        Sorry, we couldn’t find the page you’re looking for.
      </p>
      <Link to="/">
        <Button label="Go Back Home" variant="dark" />
       
      </Link>
    </div>
  );
}

export default NotFound
