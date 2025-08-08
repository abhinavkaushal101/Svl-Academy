import React, { useState } from "react";
import Logo from "/logo.jpg";
// import {  } from "react-icons/ri";
import { RiArrowDropUpLine, RiArrowDropDownLine } from "react-icons/ri";
import "../Styles/nav.css";
import { Link, NavLink } from "react-router-dom";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenExtra , setisOpenExtra] = useState(false)

   const closeMenu = () => {
    setIsOpen(false);
  setisOpenExtra(false)

  };

 const togglebtn = ()=>{
  setIsOpen(!isOpen)
  setisOpenExtra(false)
}
const togglebtn2 =()=>{
   setIsOpen(false)
  setisOpenExtra(!isOpenExtra)
 }
  return (
    <nav className="bg-white shadow-md fixed w-full z-20 top-0 left-0">
      <div className="max-w-7xl mx-auto ">
        <div class="marquee">
          <div className="scrolling flex">
            <p className="flex space-x-1.5 md:text-sm text-xs font-bold">
              {" "}
              <img className="w-10" src="/admissionopen.gif" alt="" />
              Admission Open For 2025-2026 Batch ||{" "}
              <img className="w-10" src="/admissionopen.gif" alt="" /> Education
              is the Most Powerful Weapon which you can use to change the world
              – Nelson Mandela ||{" "}
              <img className="w-10" src="/admissionopen.gif" alt="" /> Admission
              Open For 2025-2026 Batch{" "}
            </p>
          </div>
        </div>
        <div className="flex justify-between md:px-10 px-2 md:h-22 h-20 items-center">
          {/* Logo */}
          <div className=" flex justify-center space-x-3 items-center font-bold text-blue-600">
            <img
              className="md:w-[60px] w-[50px] object-cover"
              src={Logo}
              alt=""
            />
            <div>
              <h2 className="md:text-2xl text-sm">श्री विजयलक्ष्मी एकेडमी</h2>
              <h2 className="md:text-2xl text-sm">Shree VijayLaxmi Academy</h2>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex font-bold space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? " text-blue-600 border-b-2"
                    : "text-gray-700  hover:text-blue-600"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? " text-blue-600 border-b-2"
                    : "text-gray-700  hover:text-blue-600 "
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/academics"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? " text-blue-600 border-b-2"
                    : "text-gray-700  hover:text-blue-600 "
                }`
              }
            >
              Academics
            </NavLink>
            <NavLink
              to="/admissions"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? " text-blue-600 border-b-2"
                    : "text-gray-700  hover:text-blue-600 "
                }`
              }
            >
              Admissions
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? " text-blue-600 border-b-2"
                    : "text-gray-700  hover:text-blue-600 "
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Mobile Hamburger Icon */}
          <div className="md:hidden">
            <button
              onClick={togglebtn}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      <div className="w-100%  md:h-10 md:flex hidden items-center justify-center space-x-10 border-b-0 bg-blue-400 font-bold  shadow-md">
        <div className="relative group">
          <button className="flex items-center text-gray-700 hover:text-blue-600">
            Faculty
          </button>
         
        </div>

        {/* Products Dropdown */}
        
        <div className="relative group">
          <button className="flex items-center text-gray-700 hover:text-blue-600">
            Class Nur-IV
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Nursery
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              UKG
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              LKG
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-I
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-II
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
            Class-III
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-IV
            </a>
          </div>
        </div>
        
        <div className="relative group">
          <button className="flex items-center text-gray-700 hover:text-blue-600">
            Class V-XII
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
             <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-V
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-VI
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-VII
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-VIII
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-IX
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
            Class-X
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-XI
            </a>
                        <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-XII
            </a>
          </div>
        </div>

        {/* Products Dropdown */}
        <div className="relative group">
          <button className="flex items-center text-gray-700 hover:text-blue-600">
              Private Form
          </button>
         
        </div>

        {/* Resources Dropdown */}
        <div className="relative group">
          <button className="flex items-center text-gray-700 hover:text-blue-600">
            Fee Structure
           
          </button>
         
        </div>

        <div className="relative group">
          <button className="flex items-center text-gray-700 hover:text-blue-600">
            Uniform
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
             For Boy
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              For Girl
            </a>
           
          </div>
        </div>

        {/* Products Dropdown */}
        <div className="relative group">
          <Link to='/event' className="flex items-center text-gray-700 hover:text-blue-600">
            Events Calendar
            </Link>
        </div>

        {/* Resources Dropdown */}
        <div className="relative group">
          <Link to='/gallery' className="flex items-center text-gray-700 hover:text-blue-600">
           Gallery
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </Link>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
             Annual Function
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Festivals Celebration
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class Activities
            </a>
          </div>
        </div>
      </div>
   <div className="flex justify-between  bg-blue-400 ">
    <div></div>
       <div className="md:hidden ">
            <button
              onClick={togglebtn2}
              className="text-gray-700 focus:outline-none"
            >
              {isOpenExtra ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                 <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
              )}
            </button>
          </div>
   </div>
      {isOpenExtra && (
        <div className="w-100%  md:h-10 flex flex-col pl-2 space-y-2 h-[100%] justify-center space-x-10 border-b-0 bg-blue-400 font-bold  shadow-md">
        <div className="relative group border-b-gray-500 border-b-1">
          <button onClick={closeMenu} className="flex items-center text-gray-700 hover:text-blue-600">
            Faculty
          </button>
         
        </div>

        {/* Products Dropdown */}
        <div className="relative group border-b-gray-500 border-b-1">
          <button onClick={closeMenu} className="flex items-center text-gray-700 hover:text-blue-600">
            Class Nur-IV
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Nursery
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              UKG
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              LKG
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-I
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-II
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
            Class-III
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-IV
            </a>
          </div>
        </div>
        <div className="relative group border-b-gray-500 border-b-1">
          <button onClick={closeMenu} className="flex items-center text-gray-700 hover:text-blue-600">
            Class V-XII
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
             <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-V
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-VI
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-VII
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-VIII
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-IX
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
            Class-X
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-XI
            </a>
                        <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class-XII
            </a>
          </div>
        </div>

        {/* Products Dropdown */}
        <div className="relative group border-b-gray-500 border-b-1">
          <button onClick={closeMenu} className="flex items-center text-gray-700 hover:text-blue-600">
              Private Form
          </button>
         
        </div>

        {/* Resources Dropdown */}
        <div className="relative group border-b-gray-500 border-b-1">
          <button onClick={closeMenu} className="flex items-center text-gray-700 hover:text-blue-600">
            Fee Structure
           
          </button>
         
        </div>

        <div className="relative group border-b-gray-500 border-b-1">
          <button onClick={closeMenu} className="flex items-center text-gray-700 hover:text-blue-600">
            Uniform
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
             For Boy
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              For Girl
            </a>
           
          </div>
        </div>

        {/* Products Dropdown */}
        <div className="relative group border-b-gray-500 border-b-1">
          <Link onClick={closeMenu} to='/event' className="flex items-center text-gray-700 hover:text-blue-600">
            Events Calendar
            </Link>
        </div>

        {/* Resources Dropdown */}
        <div className="relative group border-b-gray-500 border-b-1">
          <Link onClick={closeMenu} to='/gallery' className="flex items-center text-gray-700 hover:text-blue-600">
           Gallery
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </Link>
          <div className="absolute left-0 mt-1 w-48 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-opacity duration-300">
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
             Annual Function
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Festivals Celebration
            </a>
            <a
              href="#"
              className="block px-4 py-2 hover:bg-gray-100 text-gray-700"
            >
              Class Activities
            </a>
          </div>
        </div>
      </div>
      )}
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <Link
            onClick={closeMenu}
            to="/"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            Home
          </Link>
          <Link
            onClick={closeMenu}
            to="/about"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            About
          </Link>
          <Link
          onClick={closeMenu}
            to="/academics"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            Academics
          </Link>
          <Link
            onClick={closeMenu}
            to="/admissions"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            Admissions
          </Link>
          <Link
            onClick={closeMenu}
            to="/contact"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
