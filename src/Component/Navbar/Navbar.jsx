import React from 'react';
import { IoMdFootball } from "react-icons/io";


const Navbar = () => {
    return (
      <div className="w-11/12 mx-auto">
        <nav className="navbar bg-base-100 shadow-sm border-b">
          <div className="navbar-start">
            <div className="flex items-center gap-2">
             
              <span><IoMdFootball className='size-10'></IoMdFootball></span>
              
              <span className="text-2xl font-bold text-blue-500">
                Football
              </span>
            </div>
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 gap-8 text-base font-medium">
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition-colors">
                  Help
                </a>
              </li>
            </ul>
          </div>

          <div className="navbar-end flex items-center gap-3">
            <a
              href="#"
              className="btn btn-ghost text-base font-medium hidden md:inline-flex"
            >
              Sign In
            </a>
            <a
              href="#"
              className="btn btn-outline border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-full px-6"
            >
              Sign Up
            </a>
          </div>
        </nav>
      </div>
    );
};

export default Navbar;