import React from 'react';
import logo from '../assets/logo.png';
const Loading = () => {
    return (
        <div className='h-screen flex items-center justify-center gap-5'>
            <img src={logo} alt="" className="w-15 h-15 animate-bounce drop-shadow-lg"/>
            <h1 className='text-2xl font-bold'>Loading......</h1>
        </div>
    );
};

export default Loading;