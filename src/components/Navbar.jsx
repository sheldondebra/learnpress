import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button';
import { HiOutlineBars4 } from "react-icons/hi2";
import { TbX } from 'react-icons/tb';


function Navbar() {

  const [mobileNav , setMobileNav] = useState(false)
  const closeMenu = () => setMobileNav(false)

 
  return (
    <div className="bg-primary text-normal relative">
      <div className=" flex justify-between mx-auto items-center py-4 px-6">
        <Link to="/">
          <img src="/assets/Logo (1).png" alt="logo" className="w-40" />
        </Link>
        <nav className="md:flex gap-6 hidden">
          <Link to="/about">About</Link>
          <Link to="/features">Features</Link>
          <Link to="/pricing">Pricing</Link>
        </nav>

        {/* Button Desktop */}
        <div className="hidden md:block">
          <Link to="/signin">
            <Button
              label="Lets start your learning journey"
              variant="primary"
            />
          </Link>
        </div>

        {/* Mobile icon */}
        <HiOutlineBars4
          onClick={() => setMobileNav(true)}
          className="md:hidden cursor-pointer size-5 "
        />
        {/* Overlay */}
        {mobileNav && (
          <div
            className=" fixed inset-0 bg-black/50 z-40"
            onClick={closeMenu}
          />
        )}
        {/* Mobile Menu */}

        <div
          className={` bg-white h-screen w-64  fixed top-0 z-50 right-0 transform transition-transform duration-300 ${mobileNav ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex flex-col gap-6 p-6 text-black">
            <TbX className="self-end text-xl" onClick={closeMenu} />
          </div>
          <nav className=" gap-4  text-primary flex flex-col p-12 text-xl">
            <Link to="/" onClick={closeMenu} className="hover:text-secondary">
              Home
            </Link>
            <Link
              to="about"
              onClick={closeMenu}
              className="hover:text-secondary"
            >
              About
            </Link>
            <Link
              to="features"
              onClick={closeMenu}
              className="hover:text-secondary"
            >
              Features
            </Link>
            <Link
              to="pricing"
              onClick={closeMenu}
              className="hover:text-secondary"
            >
              Pricing
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar
