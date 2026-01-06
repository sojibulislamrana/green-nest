import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const { login, loginWithGoogle, forgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setInfo("");
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
      toast.success("Logged in successfully ✅");
    } catch (error) {
      const msg = error.message || "Failed to login";
      setErr(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setErr("");
    setInfo("");
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
      toast.success("Logged in with Google ✅");
    } catch (error) {
      const msg = error.message || "Failed to sign in with Google";
      setErr(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    setErr("");
    setInfo("");
    if (!email) {
      const msg = "Please enter your email first to reset password.";
      setErr(msg);
      toast.error(msg);
      return;
    }
    try {
      await forgotPassword(email);
      setInfo("Password reset email sent. Please check your inbox (or spam).");
      toast.success("Reset email sent 📧");
    } catch (error) {
      const msg = error.message || "Failed to send reset email";
      setErr(msg);
      toast.error(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold text-[#0E542C]">Login</h2>

      {err ? (
        <div className="alert alert-error py-2">
          <span>{err}</span>
        </div>
      ) : null}
      {info ? (
        <div className="alert alert-success py-2 bg-[#E7F4EC] text-[#0E542C] border-[#CDE7D7]">
          <span>{info}</span>
          <a
            href="https://mail.google.com"
            target="_blank"
            rel="noreferrer"
            className="link link-primary text-xs ml-2"
          >
            Open Gmail
          </a>
        </div>
      ) : null}

      {/* email */}
      <div className="form-control">
        <label className="label">
          <span className="label-text text-[#0E542C]">Email</span>
        </label>
        <input
          type="email"
          className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C]"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </div>

      {/* password */}
      <div className="form-control">
        <label className="label flex justify-between">
          <span className="label-text text-[#0E542C]">Password</span>
          <button
            type="button"
            onClick={handleForgot}
            className="text-xs text-[#0E542C] hover:underline"
          >
            Forgot password?
          </button>
        </label>
        <div className="relative">
          <input
            type={showPass ? "text" : "password"}
            className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C] pr-16"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
          <button
            type="button"
            onClick={() => setShowPass((p) => !p)}
            className="absolute inset-y-0 right-2 text-xs text-[#0E542C]/70 hover:text-[#0E542C]"
          >
            {showPass ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="btn w-full bg-[#0E542C] hover:bg-[#0c4625] text-white border-none"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <div className="divider">or</div>

      <button
        type="button"
        onClick={handleGoogle}
        className="btn btn-outline w-full border-[#0E542C] text-[#0E542C]"
        disabled={loading}
      >
        Continue with Google
      </button>

      <p className="text-sm text-[#0E542C]/70">
        Don’t have an account?{" "}
        <Link to="/auth/register" className="link text-[#0E542C] font-medium">
          Create one
        </Link>
      </p>
    </form>
  );
};

export default Login;
