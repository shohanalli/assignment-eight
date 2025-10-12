import { Component } from "react";
import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Apps from "../pages/Apps";

import AppsDetails from "../pages/AppsDetails";
import ErrorPage from "../pages/ErrorPage";
import Installation from "../pages/Inastallation";

const router = createBrowserRouter([
        {
        path : '/',
        element : <MainLayout></MainLayout>,
        errorElement : <ErrorPage></ErrorPage>,
        children:[
            {index:true, element:<Home></Home>},
            { path:'/apps', element:<Apps></Apps>},
            {path:'/installation', element: <Installation></Installation>},
            {path:'/apps/:id', element: <AppsDetails></AppsDetails>}
        ]
        }
])

export default router;