import React from "react";

const HeroSection = () => {
  return (
    <div className="bg-[#F5F5F5]">
      <div className="w-[95%] lg:w-[70%] mx-auto text-center">
        <div className="pt-8 lg:pt-15 pb-4">
          <h1 className="font-bold lg:text-6xl text-4xl py-5 text-[#001931] leading-16">
            We Build <br />{" "}
            <span
              className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] 
             bg-clip-text text-transparent"
            >
              Productive
            </span>{" "}
            Apps
          </h1>
          <p className="text-[18px] font-basic text-[#627382]">
            <span> At HERO.IO</span>, we craft innovative apps designed to make
            everyday life simpler, smarter, and more exciting. Our goal is to
            turn your ideas into digital experiences that truly make an impact.
          </p>
        </div>
        <div className="flex  justify-center gap-3 py-5">
          <span className="flex items-center border border-[#D2D2D2] px-5 py-2 rounded-md">
            <img
              src="https://i.ibb.co.com/5X7CbGGG/app.png"
              className="h-8 mr-2 w-auto"
            />
            <a className=" text-xl  font-semibold">Google Play</a>
          </span>
          <span className="flex items-center border border-[#D2D2D2] px-5 py-2 rounded-md">
            <img
              src="https://i.ibb.co.com/v6BHMpCW/app-store.png"
              className="h-8 mr-2 w-auto"
            />
            <a className="text-xl  font-semibold">App store</a>
          </span>
        </div>
        <div className="mt-4">
          <img
            src="https://i.ibb.co.com/Zpc24gfN/hero.png"
            alt="hero-image"
            className="w-full max-w-[800px] mx-auto h-auto object-contain"
          />
        </div>
      </div>
      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white lg:py-12 py-8">
        <div className=" w-[95%] lg:w-[70%] mx-auto text-center">
            <h2 className="text-2 md:text-4xl font-semibold">Trusted by Millions, Built for You</h2>
            <div className="md:flex  justify-center pt-10">
                <div className="space-y-2 mr-8">
                    <p className="text-base">Total Downloads</p>
                    <h3 className="text-3xl lg:text-5xl font-bold">29.6M</h3>
                    <p className="text-base">21% more than last month</p>
                </div>
                <div className="space-y-2 mr-8">
                    <p className="text-base">Total Reviews</p>
                    <h3 className="text-3xl lg:text-5xl font-bold">906K</h3>
                    <p className="text-base">46% more than last month</p>
                </div>
                <div className="space-y-2">
                    <p className="text-base">Active Apps</p>
                    <h3 className="text-3xl lg:text-5xl font-bold">132+</h3>
                    <p className="text-base">31% more will Launch</p>
                </div>
                <div></div>
                <div></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
