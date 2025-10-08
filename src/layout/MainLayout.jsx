import React from 'react';
import Header from '../component/Header';
import { Outlet } from 'react-router';
import Footer from '../component/Footer';

const MainLayout = () => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Header></Header>
        <div  className='flex-1'>
         <Outlet></Outlet>
        </div>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;