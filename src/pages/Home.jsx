import React from "react";
import HeroSection from "../component/HeroSection";
import useApps from "../Hooks/MainHooks";
import AppCards from "../component/AppCards";
import { Link } from "react-router";
import Loading from "../component/Loading";

const Home = () => {
  const { apps, loading } = useApps();
  const homeApps = apps.slice(0, 8);
  if (loading){
    return <Loading></Loading>
  }
  return (
    <div className="bg-[#F5F5F5] pb-10">
      <HeroSection></HeroSection>
      <div className="w-[95%] md:w-[90%] mx-auto text-center py-8 md:py-13">
        <h1 className="text-4xl font-bold text-[#001931]">Trending Apps</h1>
        <p className="text-base py-3 text-[#627382]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {homeApps.map((app) => (
          <AppCards key={app.id} app={app}></AppCards>
        ))}
      </div>

    <div className=' bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex justify-center px-6 py-2 text-amber-50 rounded-md w-[150px] mx-auto'>
    <Link to='./Apps'>Show All</Link>
    </div>

    </div>
  );
};

export default Home;
