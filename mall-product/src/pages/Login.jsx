import React, { useState } from "react";

function Login({ onLogin, onForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    setError("");
    onLogin(email.split("@")[0] || "Mall Admin");
  };

  return (
    <div className="auth-page">
      <div className="card auth-card shadow-lg">
        <div className="card-body">
          <div className="auth-brand mb-4">
            <div className="auth-logo">M</div>
            <div>
              <h4 className="mb-1">Mall Product</h4>
              <p className="auth-brand-tag mb-0">Simplify your store dashboard</p>
            </div>
          </div>

          <h3 className="mb-2">Welcome back</h3>
          <p className="mb-4 text-muted">
            Sign in to access orders, customers, products, and reports.
          </p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                id="email"
                type="email"
                className="form-control"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="password-field-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="rememberMe"
                />
                <label className="form-check-label" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={onForgotPassword}
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Sign In
            </button>
          </form>

          <p className="text-center text-muted mt-4 mb-0 auth-footer">
            Use any credentials for demo access and manage your mall dashboard
            from any device.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
