import React from "react";
import { CiGlobe } from "react-icons/ci";
import { FaFacebook, FaGithub, FaTwitter } from "react-icons/fa";
import { GrLinkedinOption } from "react-icons/gr";

const Footer = () => {
  return (
    <div className="bg-primary ">
      <div className="md:flex space-y-10  justify-between mx-auto container md:py-28 p-12">
        <div className="max-w-sm">
          <img src="/assets/Logo (1).png" alt="logo" className="w-62 mb-5" />
          <p className="text-gray-300 text-lg ">
            Top learning experiences that create more talent in the world.
          </p>
        </div>
        <div className="md:flex space-x-12">
          <div>
            <h3 className="text-white text-2xl mb-5">Links </h3>
            <ul className="text-gray-300">
              <li>About us</li>
              <li>Programs</li>
              <li>Contact</li>
              <li>FAQs</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-2xl mb-5">Social</h3>
            <ul className="text-gray-300">
              <li>Twitter</li>
              <li>LinkedIn</li>
              <li>Facebook</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-2xl mb-5">Legal</h3>
            <ul className="text-gray-300">
              <li>Terms</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t container mx-auto py-6 flex justify-between border-gray-200">
        <p className="text-xl text-gray-200">© 2024 The programmers University. All rights reserved.</p>
        <div className="flex text-gray-200 gap-4 text-xl">
          <FaTwitter/>
          <GrLinkedinOption/>
          <FaFacebook/>
          <FaGithub/>
          <CiGlobe/>

        </div>
      </div>
    </div>
  );
};

export default Footer;
