import React, { useState } from "react";

function ForgotPassword({ onCancel, onPasswordReset }) {
  const [mobile, setMobile] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [sentCode, setSentCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const validateMobile = (value) => {
    return /^\+?\d{10,15}$/.test(value.trim());
  };

  const handleSendOtp = () => {
    if (!validateMobile(mobile)) {
      setError("Enter a valid mobile number with country code.");
      setMessage("");
      return;
    }

    const code = String(Math.floor(100000 + Math.random() * 900000));
    setSentCode(code);
    setStep(2);
    setError("");
    setMessage(`OTP sent to ${mobile}. For demo, your code is ${code}.`);
  };

  const handleVerifyOtp = () => {
    if (!otpInput) {
      setError("Enter the OTP sent to your phone.");
      return;
    }
    if (otpInput !== sentCode) {
      setError("The OTP is incorrect. Please try again.");
      return;
    }
    if (!newPassword) {
      setError("Enter your new password.");
      return;
    }

    setError("");
    setMessage("Password reset successful. Please sign in with your new password.");
    setStep(3);
  };

  const handleReset = () => {
    setMobile("");
    setOtpInput("");
    setSentCode("");
    setNewPassword("");
    setShowPassword(false);
    setStep(1);
    setMessage("");
    setError("");
    onPasswordReset();
  };

  return (
    <div className="auth-page">
      <div className="card auth-card shadow-lg">
        <div className="card-body">
          <div className="auth-brand mb-4">
            <div className="auth-logo">M</div>
            <div>
              <h4 className="mb-1">Forgot Password</h4>
              <p className="auth-brand-tag mb-0">
                Reset your password with a mobile OTP.
              </p>
            </div>
          </div>

          {message && <div className="alert alert-success">{message}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          {step === 1 && (
            <div>
              <div className="mb-3">
                <label htmlFor="mobile" className="form-label">
                  Mobile number
                </label>
                <input
                  id="mobile"
                  type="tel"
                  className="form-control"
                  value={mobile}
                  onChange={(event) => setMobile(event.target.value)}
                  placeholder="e.g. +923001234567"
                />
              </div>
              <button
                type="button"
                className="btn btn-primary w-100 mb-3"
                onClick={handleSendOtp}
              >
                Send OTP
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div className="mb-3">
                <label htmlFor="otp" className="form-label">
                  Enter OTP
                </label>
                <input
                  id="otp"
                  type="text"
                  className="form-control"
                  value={otpInput}
                  onChange={(event) => setOtpInput(event.target.value)}
                  placeholder="6-digit OTP"
                />
              </div>
              <div className="mb-3">
                <label htmlFor="newPassword" className="form-label">
                  New password
                </label>
                <div className="password-field-wrapper">
                  <input
                    id="newPassword"
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    placeholder="Create a new password"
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
              <button
                type="button"
                className="btn btn-primary w-100 mb-3"
                onClick={handleVerifyOtp}
              >
                Verify OTP & Reset
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="d-grid gap-2">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleReset}
              >
                Back to Login
              </button>
            </div>
          )}

          <div className="text-center mt-3">
            <button type="button" className="btn btn-link" onClick={onCancel}>
              Return to login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
