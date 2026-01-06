// src/pages/Contact.jsx
import React from "react";

const ContactPage = () => {
  return (
    <div className="min-h-[70vh]">
      {/* hero */}
      <div className="bg-[#E7F4EC] border-b border-[#CDE7D7] py-10">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#0E542C] mb-2">
            Contact
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0E542C]">
            Let’s talk plants 🌱
          </h1>
          <p className="mt-3 text-[#0E542C]/70 max-w-3xl">
            Got a question about care level, booking a consultation, or
            reporting a bug in the app? Send us a message.
          </p>
        </div>
      </div>

      {/* content */}
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-8">
        {/* form */}
        <form className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#0E542C] mb-1">
              Your name
            </label>
            <input
              className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C]"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0E542C] mb-1">
              Email address
            </label>
            <input
              type="email"
              className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C]"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#0E542C] mb-1">
              Message
            </label>
            <textarea
              className="textarea textarea-bordered w-full border-[#CDE7D7] focus:border-[#0E542C]"
              rows="4"
              placeholder="Tell us how we can help…"
            ></textarea>
          </div>
          <button
            type="submit"
            className="btn bg-[#0E542C] hover:bg-[#0c4625] text-white border-none"
          >
            Send message
          </button>
          <p className="text-xs text-[#0E542C]/40">
            We usually reply within 1 business day.
          </p>
        </form>

        {/* info */}
        <div className="space-y-4">
          <div className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#0E542C] mb-2">
              Contact info
            </h2>
            <p className="text-sm text-[#0E542C]/70">
              Email: <span className="font-medium">support@greennest.app</span>
            </p>
            <p className="text-sm text-[#0E542C]/70 mt-1">
              Phone: <span className="font-medium">+880-1X-XXXXXXX</span>
            </p>
            <p className="text-sm text-[#0E542C]/70 mt-1">
              Location: Dhaka / Sydney (remote)
            </p>
          </div>

          <div className="bg-[#E7F4EC] border border-[#CDE7D7] rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-medium text-[#0E542C] mb-2">
              Prefer social?
            </h3>
            <p className="text-sm text-[#0E542C]/70">
              DM us on Facebook or Instagram with a photo of your plant and
              we’ll check it.
            </p>
          </div>

          <div className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm font-medium text-[#0E542C] mb-2">Office</h3>
            <div className="w-full h-32 bg-[#CDE7D7]/50 rounded-lg flex items-center justify-center text-xs text-[#0E542C]/60">
              22/B, Shembari Road, Mymensingh.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
