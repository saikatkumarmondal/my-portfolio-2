import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar"; // Make sure to import Navbar
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
