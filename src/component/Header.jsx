import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/logo.png';
import { Github } from 'lucide-react';
const Header = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow nav-design space-y-5">
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/apps'>App</NavLink>
        <NavLink to='/installation'>Installation</NavLink>
      </ul>
    </div>
        <span className='flex items-center'>
            <img src={logo} className="h-12 w-auto"/>
                <a className=" text-2xl bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
             bg-clip-text text-transparent font-bold">Hero.io</a>
        </span>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="nav-design">
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/apps'>App</NavLink>
        <NavLink to='/installation'>Installation</NavLink>

    </ul>
  </div>
  <div className="navbar-end ">
    <div className='bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex px-6 py-2 text-amber-50 rounded-md'>
    <Github />
    <Link to="https://github.com/shohanalli/assignment-eight.git">Button</Link>
    </div>
  </div>
</div>
        </div>
    );
};

export default Header;