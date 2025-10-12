import React from "react";
import Header from "../component/Header";
import { Outlet, useNavigation } from "react-router";
import Footer from "../component/Footer";
import Loading from "../component/Loading";

const MainLayout = () => {
  const navigation = useNavigation();
  return (
    <div className="flex flex-col min-h-screen">
      <Header></Header>
      {navigation.state === "loading" ? (
        <Loading></Loading>
      ) : (
        <div className="flex-1">
          <Outlet></Outlet>
        </div>
      )}

      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
