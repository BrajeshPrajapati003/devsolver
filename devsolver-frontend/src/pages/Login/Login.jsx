import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import "./Login.css";

import Button from "../../components/ui/Button/Button";
import Input from "../../components/ui/Input/Input";
import AuthFlow from "./components/AuthFlow/AuthFlow";
import PasswordInput from "../../components/ui/PasswordInput/PasswordInput";

import { loginUser } from "../../api/authApi";
import useAuth from "../../context/useAuth";

const Login = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {

      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      const { token, user } = response.data;

      login(user, token);

      navigate(from, { replace: true });

    } catch (error) {

      console.error("Login failed:", error);

      if (error.response?.data?.message) {

        setError(error.response.data.message);

      } else {

        setError(
          "Unable to login. Please check your credentials."
        );

      }

    } finally {

      setLoading(false);

    }

  };

  return (
    <section className="login-page">

      <div className="login-card">

        {/* LEFT */}

        <div className="login-left">

          <h1>
            Welcome Back to <span>DevSolver</span>
          </h1>

          <p>
            Continue solving technical problems and collaborate
            with developers around the world.
          </p>

          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="forgot-password">
              <Link to="#">
                Forgot Password?
              </Link>
            </div>

            {error && (
              <p className="login-error">
                {error}
              </p>
            )}

            <Button
              text={loading ? "Logging in..." : "Login"}
              type="submit"
              disabled={loading}
            />

          </form>

          <p className="login-footer">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>

        </div>

        {/* RIGHT */}

        <div className="login-right">

          <AuthFlow
            title="Authentication Flow"
            steps={[
              "👤 User",
              "🔐 Login Request",
              "☕ Spring Boot API",
              "🛡 Spring Security",
              "🎫 JWT Token",
              "✅ Authenticated"
            ]}
          />

        </div>

      </div>

    </section>
  );
};

export default Login;