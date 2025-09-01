import React from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <>
      <div className="bg-gray-200 min-h-screen">
        <Navbar />
        <div className="w-3/4 mx-auto py-4">
          <Outlet />
        </div>
      </div>
    </>
  );
}
