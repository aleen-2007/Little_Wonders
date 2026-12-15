
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import "../login.css";

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    let result;

    if (isRegister) {
      result = register(name, email.trim().toLowerCase(), password);
    } else {
      result = login(email.trim().toLowerCase(), password);
    }

    if (result) {
      setError(result);
      return;
    }

    const destination = location.state?.from?.pathname || "/";
    navigate(destination, { replace: true });
  }

  return (
    <>
      <Header />

      <main className="login-page">
        <div className="login-container">

          <div className="login-card">

            <div className="login-decoration">✦</div>

            <p className="login-eyebrow">
              THE CRAFTIQUE EXPERIENCE
            </p>

            <h1>
              {isRegister ? "Create Your Account" : "Welcome Back"}
            </h1>

            <p className="login-description">
              {isRegister
                ? "Join our community and discover the beauty of handmade living."
                : "We're happy to have you back. Sign in to continue your journey."}
            </p>

            <form onSubmit={handleSubmit}>

              {isRegister && (
                <div className="login-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="login-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="login-field">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />
              </div>

              {error && (
                <p className="login-error">{error}</p>
              )}

              <button type="submit" className="login-button">
                {isRegister ? "Create Account" : "Sign In"}
              </button>

            </form>

            <div className="login-switch">
              <span>
                {isRegister
                  ? "Already have an account?"
                  : "Don't have an account?"}
              </span>

              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError("");
                }}
              >
                {isRegister ? "Sign In" : "Create Account"}
              </button>
            </div>

            <div className="login-bottom">
              <Link to="/">← Back to Home</Link>
            </div>

          </div>

          <p className="login-footer-text">
            Handmade with love. Made to be cherished.
          </p>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Login;