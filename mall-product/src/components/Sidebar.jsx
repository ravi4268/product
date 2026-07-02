import React from "react";

function Sidebar({ isOpen, selectedPage, onSelectPage, closeSidebar }) {
  const menuItems = [
    "Dashboard",
    "Products",
    "Orders",
    "Customers",
    "Gallery",
    "Inventory",
    "Reports",
  ];

  return (
    <div
      className={`bg-dark text-white p-3 sidebar ${
        isOpen ? "show-sidebar" : ""
      }`}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="m-0">Menu</h5>
        <button
          className="btn btn-sm btn-outline-light d-md-none"
          onClick={closeSidebar}
          aria-label="Close sidebar"
        >
          ×
        </button>
      </div>

      <ul className="list-unstyled mb-0">
        {menuItems.map((item) => (
          <li key={item} className="mb-3">
            <button
              type="button"
              className={`btn btn-link text-start p-0 w-100 sidebar-link ${
                selectedPage === item ? "active" : ""
              }`}
              onClick={() => onSelectPage(item)}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;