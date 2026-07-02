import React from "react";

function Navbar({ toggleSidebar, userName, onLogout }) {
    return(
       <nav className="navbar navbar-dark bg-dark px-3 d-flex justify-content-between align-items-center flex-wrap">
      <button
        className="btn btn-outline-light navbar-toggler me-3"
        onClick={toggleSidebar}
        aria-label="Open sidebar"
        type="button"
      >
        ☰
      </button>

      <div className="navbar-brand-wrapper d-flex align-items-center flex-grow-1">
        <div className="navbar-logo" aria-hidden="true">
          M
        </div>
        <div className="navbar-brand-text text-white">
          <span className="brand-name">Mall Management</span>
        </div>
      </div>

      <div className="navbar-user text-white text-end">
        <div className="navbar-welcome">Welcome back, {userName}</div>
        {onLogout && (
          <button
            type="button"
            className="btn btn-sm btn-outline-light mt-2"
            onClick={onLogout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>  
    );
}

export default Navbar;