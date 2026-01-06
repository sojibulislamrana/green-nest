// src/pages/About.jsx
import React from "react";

const About = () => {
  return (
    <div className="min-h-[70vh]">
      {/* top band */}
      <div className="bg-[#E7F4EC] border-b border-[#CDE7D7] py-10">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#0E542C] mb-2">
            About Green Nest
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0E542C]">
            We make indoor plants simple 🌿
          </h1>
          <p className="mt-3 text-[#0E542C]/70 max-w-3xl">
            Green Nest is a small plant-focused web app where users can explore,
            save and get guidance on indoor plants. Our goal is to help people
            build a healthier, greener corner — even in apartments.
          </p>
        </div>
      </div>

      {/* content */}
      <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-6">
        {/* mission */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-[#0E542C] mb-3">
              Our mission
            </h2>
            <p className="text-sm text-[#0E542C]/70 leading-relaxed">
              We believe plant care shouldn’t be overwhelming. By giving you
              descriptions, care levels, and even consultation booking, we make
              it easier to pick the right plant for your light, room and
              routine.
            </p>
            <p className="text-sm text-[#0E542C]/70 mt-3">
              This project also demonstrates authentication, protected routes,
              and dynamic data loading from a JSON source.
            </p>
          </div>

          {/* timeline / values */}
          <div className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm space-y-4">
            <h2 className="text-xl font-semibold text-[#0E542C]">
              What we care about
            </h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-[#0E542C]/10 flex items-center justify-center text-xs text-[#0E542C] font-bold">
                  1
                </span>
                <div>
                  <p className="font-medium text-[#0E542C]">
                    Simplicity in plant care
                  </p>
                  <p className="text-xs text-[#0E542C]/60">
                    Clear tips, care levels, and descriptive cards.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-[#0E542C]/10 flex items-center justify-center text-xs text-[#0E542C] font-bold">
                  2
                </span>
                <div>
                  <p className="font-medium text-[#0E542C]">
                    Learning-by-doing
                  </p>
                  <p className="text-xs text-[#0E542C]/60">
                    We encourage users to consult experts when confused.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-[#0E542C]/10 flex items-center justify-center text-xs text-[#0E542C] font-bold">
                  3
                </span>
                <div>
                  <p className="font-medium text-[#0E542C]">Green aesthetic</p>
                  <p className="text-xs text-[#0E542C]/60">
                    Consistent plant-based color palette across pages.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* sidebar / stats */}
        <div className="space-y-4">
          <div className="bg-white border border-[#CDE7D7] rounded-2xl p-6 shadow-sm">
            <h3 className="text-sm uppercase tracking-wide text-[#0E542C]/80 mb-3">
              Quick facts
            </h3>
            <ul className="space-y-3 text-sm text-[#0E542C]/80">
              <li>✅ Built with React + Firebase Auth</li>
              <li>✅ Protected plant details page</li>
              <li>✅ Green-themed UI with daisyUI</li>
              <li>✅ Local JSON data for plants</li>
            </ul>
          </div>
          <div className="bg-[#E7F4EC] border border-[#CDE7D7] rounded-2xl p-6 shadow-sm">
            <p className="text-sm text-[#0E542C]/80 mb-2">
              “Every home deserves one green corner.”
            </p>
            <p className="text-xs text-[#0E542C]/60">— Green Nest team</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
