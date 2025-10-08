import { Component } from "react";
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Apps from "../pages/Apps";
import Inastallation from "../pages/Inastallation";

const router = createBrowserRouter([
        {
        path : '/',
        element : <MainLayout></MainLayout>,
        children:[
            {index:true, element:<Home></Home>},
            { path:'/apps', element:<Apps></Apps>},
            {path:'/installation', element: <Inastallation></Inastallation>}
        ]
        }
])

export default router;