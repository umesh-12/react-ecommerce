import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export default function Layout() {
  return (
    <div className="app">
      <ScrollToTop />
      <Navbar />
      <main className="main container">
        <Outlet />   {/* 👈 Current page yaha dekhinchha */}
      </main>
      <Footer />
    </div>
  );
}