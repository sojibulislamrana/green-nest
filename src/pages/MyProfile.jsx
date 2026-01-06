import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const MyProfile = () => {
  const { user, loading, updateUserProfile } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [photoURL, setPhotoURL] = useState("/avatar.png");
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  // preload current user info
  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName || "");
      setPhotoURL(user.photoURL || "/avatar.png");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setStatus(null);
    try {
      await updateUserProfile(displayName, photoURL);
      setStatus({ type: "success", msg: "Profile updated successfully ✅" });
    } catch (err) {
      setStatus({
        type: "error",
        msg: err.message || "Failed to update profile",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#0E542C]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-[#0E542C]/70">
        You are not logged in.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-linear-to-r from-[#0E542C] to-[#147543] rounded-2xl p-6 text-white shadow-sm">
        <p className="text-xs uppercase tracking-[0.3em] mb-2">
          Green Nest account
        </p>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-white/80 mt-1">
          Update your name and profile picture. Email comes from Firebase.
        </p>
      </div>

      {/* card */}
      <div className="bg-white border border-[#CDE7D7] rounded-2xl shadow-sm p-6 md:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
          <div className="avatar">
            <div className="w-20 h-20 rounded-full ring ring-[#CDE7D7] ring-offset-2 ring-offset-white overflow-hidden bg-[#E7F4EC]">
              <img
                src={photoURL || user.photoURL || "/avatar.png"}
                alt={displayName || user.email}
              />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#0E542C]">
              {displayName || user.displayName || "Unnamed user"}
            </h2>
            <p className="text-sm text-[#0E542C]/60">{user.email}</p>
            <p className="mt-2 inline-flex text-[11px] px-3 py-1 rounded-full bg-[#E7F4EC] text-[#0E542C]">
              Indoor plant enthusiast 🌿
            </p>
          </div>
        </div>

        <div className="divider m-0 before:bg-[#CDE7D7] after:bg-[#CDE7D7]">
          Update profile
        </div>

        {/* form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium text-[#0E542C]">
                Display name
              </span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C] focus:outline-none"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
            />
          </div>

          {/* photo url */}
          <div className="form-control">
            <label className="label flex justify-between">
              <span className="label-text font-medium text-[#0E542C]">
                Photo URL
              </span>
              <span className="text-[10px] text-[#0E542C]/40">
                Paste an image link
              </span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C] focus:outline-none"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-medium text-[#0E542C]">
                Email
              </span>
            </label>
            <input
              type="email"
              className="input input-bordered w-full bg-[#E7F4EC]/50 border-[#CDE7D7] text-[#0E542C]/80"
              value={user.email}
              readOnly
              disabled
            />
            <label className="label">
              <span className="label-text-alt text-[#0E542C]/40">
                Email is managed by Firebase and cannot be changed here.
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="btn bg-[#0E542C] hover:bg-[#0c4625] text-white border-none"
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Profile"}
          </button>

          {status && (
            <div
              className={`alert ${
                status.type === "success" ? "alert-success" : "alert-error"
              } mt-2 py-2 bg-[#E7F4EC] border-[#CDE7D7] text-[#0E542C]`}
            >
              <span className="text-sm">{status.msg}</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default MyProfile;
