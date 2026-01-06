// src/pages/PrivacyPolicy.jsx
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-[70vh]">
      {/* hero */}
      <div className="bg-[#E7F4EC] border-b border-[#CDE7D7] py-10">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#0E542C] mb-2">
            Privacy Policy
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0E542C]">
            Your data, your plants, your control.
          </h1>
          <p className="mt-3 text-[#0E542C]/70 max-w-3xl">
            This app uses Firebase Authentication to let you log in and manage
            your plant-related data. We keep it minimal and only collect what’s
            needed.
          </p>
        </div>
      </div>

      {/* content */}
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
        <section className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="text-lg font-semibold text-[#0E542C]">
            1. What we collect
          </h2>
          <p className="text-sm text-[#0E542C]/70">
            When you sign up or log in, we receive your email address, and (if
            provided) your display name and photo URL from Firebase Auth.
          </p>
          <p className="text-sm text-[#0E542C]/70">
            We do not store passwords — those are handled by Firebase.
          </p>
        </section>

        <section className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="text-lg font-semibold text-[#0E542C]">
            2. How we use it
          </h2>
          <ul className="list-disc ml-5 text-sm text-[#0E542C]/70 space-y-2">
            <li>To authenticate you and show protected pages.</li>
            <li>To pre-fill your name/email in consultation forms.</li>
            <li>To personalize your profile page.</li>
          </ul>
        </section>

        <section className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="text-lg font-semibold text-[#0E542C]">
            3. Third-party services
          </h2>
          <p className="text-sm text-[#0E542C]/70">
            We rely on Firebase (Google) services. Their terms and privacy
            policy also apply to your account.
          </p>
        </section>

        <section className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="text-lg font-semibold text-[#0E542C]">
            4. Your control
          </h2>
          <p className="text-sm text-[#0E542C]/70">
            You can update your display name and photo from the{" "}
            <b>My Profile</b> page. To delete your Firebase account completely,
            contact us via the Contact page.
          </p>
        </section>

        <p className="text-xs text-[#0E542C]/40">
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
