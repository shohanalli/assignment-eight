import React from 'react';
import logo from '../assets/logo.png';
const Footer = () => {
    return (
        <div>
<footer className="footer sm:footer-horizontal bg-[#001931] text-white p-10">
  <aside>
        <span className='flex items-center'>
            <img src={logo} className="h-12 w-auto"/>
                <a className=" text-2xl text-white font-bold">Hero.io</a>
        </span>
        <p className='pt-5 text-[18px]'>
      Hero.io
      <br />
      Providing reliable tech since 1992
    </p>
  </aside>
  <nav>
    <h6 className="footer-title">Services</h6>
    <a className="link link-hover">Branding</a>
    <a className="link link-hover">Design</a>
    <a className="link link-hover">Marketing</a>
    <a className="link link-hover">Advertisement</a>
  </nav>
  <nav>
    <h6 className="footer-title">Company</h6>
    <a className="link link-hover">About us</a>
    <a className="link link-hover">Contact</a>
    <a className="link link-hover">Jobs</a>
    <a className="link link-hover">Press kit</a>
  </nav>
  <nav>
    <h6 className="footer-title">Legal</h6>
    <a className="link link-hover">Terms of use</a>
    <a className="link link-hover">Privacy policy</a>
    <a className="link link-hover">Cookie policy</a>
  </nav>
</footer>
<div className="footer sm:footer-horizontal footer-center bg-[#001931] text-white p-4 border-t border-[#ffffff4d]">
  <aside>
    <p>Copyright © {new Date().getFullYear()} - All right reserved by Hero.io</p>
  </aside>
</div>
        </div>
    );
};

export default Footer;