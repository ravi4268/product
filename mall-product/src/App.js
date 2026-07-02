import React, { useState } from "react";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Logout from "./pages/Logout";
import ForgotPassword from "./pages/ForgotPassword";
import "./App.css";

function App() {
  const [authState, setAuthState] = useState(() => {
    return localStorage.getItem("authState") || "login";
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem("userName") || "Mall Admin";
  });

  const handleLogin = (name) => {
    const finalName = name || "Mall Admin";
    setUserName(finalName);
    setAuthState("app");
    localStorage.setItem("userName", finalName);
    localStorage.setItem("authState", "app");
  };

  const handleLogout = () => {
    setAuthState("logout");
    localStorage.setItem("authState", "logout");
  };

  const handleReturnToLogin = () => {
    setUserName("Mall Admin");
    setAuthState("login");
    localStorage.setItem("userName", "Mall Admin");
    localStorage.setItem("authState", "login");
  };

  if (authState === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onForgotPassword={() => setAuthState("forgot")}
      />
    );
  }

  if (authState === "forgot") {
    return (
      <ForgotPassword
        onCancel={() => setAuthState("login")}
        onPasswordReset={() => setAuthState("login")}
      />
    );
  }

  if (authState === "logout") {
    return <Logout onSignIn={handleReturnToLogin} />;
  }

  return <Layout userName={userName} onLogout={handleLogout} />;
}

export default App;