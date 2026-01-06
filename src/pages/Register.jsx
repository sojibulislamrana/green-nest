import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const SignUp = () => {
  const { register: registerUser, loginWithGoogle } = useAuth();
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const validatePassword = (pwd) => {
    if (pwd.length < 6) return "Password must be at least 6 characters.";
    if (!/[A-Z]/.test(pwd)) return "Password must contain an uppercase letter.";
    if (!/[a-z]/.test(pwd)) return "Password must contain a lowercase letter.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");

    // client-side password rules
    const pwdErr = validatePassword(password);
    if (pwdErr) {
      setErr(pwdErr);
      toast.error(pwdErr);
      return;
    }

    setLoading(true);
    try {
      await registerUser(email, password, name, photoURL);
      toast.success("Account created successfully ✅");
      navigate(from, { replace: true });
    } catch (error) {
      const msg = error.message || "Failed to sign up";
      setErr(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setErr("");
    setLoading(true);
    try {
      await loginWithGoogle();
      toast.success("Signed in with Google ✅");
      navigate("/", { replace: true });
    } catch (error) {
      const msg = error.message || "Failed to sign in with Google";
      setErr(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold text-[#0E542C]">Register</h2>

      {err ? (
        <div className="alert alert-error py-2">
          <span>{err}</span>
        </div>
      ) : null}

      {/* name */}
      <div className="form-control">
        <label className="label">
          <span className="label-text text-[#0E542C]">Full name</span>
        </label>
        <input
          type="text"
          className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C]"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Green Nest User"
          required
        />
      </div>

      {/* photo url */}
      <div className="form-control">
        <label className="label flex justify-between">
          <span className="label-text text-[#0E542C]">Photo URL</span>
          <span className="text-[10px] text-[#0E542C]/40">optional</span>
        </label>
        <input
          type="text"
          className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C]"
          value={photoURL}
          onChange={(e) => setPhotoURL(e.target.value)}
          placeholder="https://....."
        />
      </div>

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

      {/* password with toggle + validation hint */}
      <div className="form-control">
        <label className="label flex justify-between">
          <span className="label-text text-[#0E542C]">Password</span>
          <span className="text-[10px] text-[#0E542C]/40">
            1 upper, 1 lower, 6+ chars
          </span>
        </label>
        <div className="relative">
          <input
            type={showPass ? "text" : "password"}
            className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C] pr-16"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 characters"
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
        {loading ? "Creating..." : "Create account"}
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
        Already have an account?{" "}
        <Link to="/auth/login" className="link text-[#0E542C] font-medium">
          Login
        </Link>
      </p>
    </form>
  );
};

export default SignUp;
