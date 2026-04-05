import React from "react";
import { Outlet } from "react-router-dom";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth flex flex-col">
      <NavBar />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
