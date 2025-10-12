import React from "react";


const Nodata = ({onReset}) => {
  return (
    <div className="text-center">
      <h1 className="text-3xl text-gray-500 font-semibold">No Apps Found</h1>

      <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-3 mt-6 px-10 rounded-md inline-block hover:scale-105 transition-transform duration-300">
        <button  onClick={onReset} className="cursor-pointer text-2xl text-amber-50 font-medium">
          See All Apps
        </button>
      </div>
    </div>
  );
};

export default Nodata;