import React from "react";

function Logout({ onSignIn }) {
  return (
    <div className="auth-page">
      <div className="card logout-card shadow-lg">
        <div className="card-body text-center">
          <h3 className="mb-3">You have successfully logged out</h3>
          <p className="text-muted mb-4">
            Thanks for using the mall management dashboard. Click below to sign in again.
          </p>
          <button type="button" className="btn btn-primary w-100" onClick={onSignIn}>
            Sign In Again
          </button>
        </div>
      </div>
    </div>
  );
}

export default Logout;
