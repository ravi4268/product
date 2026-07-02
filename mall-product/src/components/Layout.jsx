import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Dashboard from "../pages/Dashboard";
import Product from "../pages/Products";
import Orders from "../pages/Orders";
import Customers from "../pages/Customers";
import Reports from "../pages/Reports";
import Inventory from "../pages/Inventory";
import Gallery from "../pages/Gallery";

function Layout({ userName, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPage, setSelectedPage] = useState(() => {
    return localStorage.getItem("selectedPage") || "Dashboard";
  });

  const renderPage = () => {
    switch (selectedPage) {
      case "Customers":
        return <Customers />;
      case "Products":
        return <Product />;
      case "Orders":
        return <Orders />;
      case "Gallery":
        return <Gallery />;
        case "Reports":
        return <Reports />;
      case "Inventory":
        return <Inventory />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <Navbar toggleSidebar={() => setIsOpen(!isOpen)} userName={userName} onLogout={onLogout} />

      <div className={`overlay ${isOpen ? "show" : ""}`} onClick={() => setIsOpen(false)} />

      <div className="d-flex">
        <Sidebar
          isOpen={isOpen}
          selectedPage={selectedPage}
          onSelectPage={(page) => {
            setSelectedPage(page);
            localStorage.setItem("selectedPage", page);
            setIsOpen(false);
          }}
          closeSidebar={() => setIsOpen(false)}
        />

        <div className="content p-4">{renderPage()}</div>
      </div>
    </>
  );
}

export default Layout;