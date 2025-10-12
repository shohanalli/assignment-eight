import React from 'react';
import { Link } from 'react-router';

const AppError = () => {
    return (
    <div className="pt-10">
      <div className="flex  items-center justify-center">
        <img
          className="h-[300px] w-[280px] "
          src=" https://i.ibb.co.com/0ygck2Kr/App-Error.png"
          alt=""
        />
      </div>
        <h1 className="font-bold text-2xl text-center mt-5">App Not found!</h1>
        <p className="text-base text-center mb-5">The App you are looking for is not available.</p>
        <div className=" bg-gradient-to-r from-[#632EE3] to-[#9F62F2] flex justify-center px-6 py-3 text-amber-50 rounded-md w-[150px] mx-auto">
          <Link to="/">Back Home</Link>
        </div>
    </div>
    );
};

export default AppError;