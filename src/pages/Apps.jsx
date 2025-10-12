import React, { useState } from "react";
import useApps from "../Hooks/MainHooks";
import AppCards from "../component/AppCards";
import Nodata from "../component/Nodata";
import Loading from "../component/Loading";

const Apps = () => {
  const {apps, loading} = useApps();
  const [search, setSearch] = useState('') ;
  const tarm = search.trim().toLowerCase();
  const searchApp = tarm ? apps.filter(app=>app.title.toLowerCase().includes(tarm)) : apps;

  if(loading){
    return <Loading></Loading>
  }

  return (
    <div className="text-center bg-[#F5F5F5] py-10">
      <h1 className="text-4xl font-bold text-[#001931]">Our All Applications</h1>
      <p className="text-base py-3 text-[#627382]">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="flex justify-between w-[95%] md:w-[90%] mx-auto py-5">
        <p className="text-xl font-bold text-[#001931]">({searchApp.length}) Apps found</p>
        <label className="input">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5"     fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input type="search" required placeholder="Search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
        </label>
      </div>
      
{searchApp.length > 0 ? (
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
    {searchApp.map((app) => (
      <AppCards key={app.id} app={app} />
    ))}
  </div>
) : (
  <div className="flex justify-center items-center  w-full">
    <Nodata onReset={() => setSearch("")}/>
  </div>
)}
    </div>
  );
};

export default Apps;
