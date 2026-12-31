
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Signup.css";

import Button from "../../components/ui/Button/Button";
import Input from "../../components/ui/Input/Input";
import PasswordInput from "../../components/ui/PasswordInput/PasswordInput";
import AuthFlow from "../Login/components/AuthFlow/AuthFlow";

import { registerUser } from "../../api/authApi";

const Signup = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !email.trim() || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (username.trim().length < 3 || username.trim().length > 30) {
      setError("Username must be between 3 and 30 characters.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        username: username.trim(),
        email: email.trim(),
        password,
      });

      navigate("/login", {
        state: { message: "Account created successfully. Please log in." },
      });

    } catch (err) {
      console.error("Registration failed:", err);

      setError(
        err.response?.data?.message ||
        "Unable to create account. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="signup-page">
      <div className="signup-card">

        <div className="signup-left">
          <h1>
            Join <span>DevSolver</span>
          </h1>

          <p>
            Create your account and become part of a community where
            developers solve problems, share knowledge, and grow together.
          </p>

          <form className="signup-form" onSubmit={handleSubmit}>

            <Input
              label="Username"
              type="text"
              name="username"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <PasswordInput
              label="Password"
              name="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <PasswordInput
              label="Confirm Password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {error && (
              <p className="signup-error">
                {error}
              </p>
            )}

            <Button
              text={loading ? "Creating Account..." : "Create Account"}
              type="submit"
              disabled={loading}
            />

          </form>

          <p className="signup-footer">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>
        </div>

        <div className="signup-right">
          <AuthFlow
            title="Registration Flow"
            steps={[
              "New Developer",
              "Enter Details",
              "Validate Information",
              "Create Account",
              "Welcome to DevSolver",
            ]}
          />
        </div>

      </div>
    </section>
  );
};

export default Signup;
