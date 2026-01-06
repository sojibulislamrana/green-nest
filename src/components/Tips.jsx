import React from "react";
import { Leaf, Sun, Droplets, Thermometer } from "lucide-react";

const tips = [
  {
    title: "Water smart, not hard",
    desc: "Let the top 2–3 cm of soil dry before watering. Most indoor plants hate soggy roots.",
    icon: <Droplets className="w-5 h-5 text-[#0E542C]" />,
    color: "bg-[#E7F4EC]",
  },
  {
    title: "Give them gentle light",
    desc: "Place plants near bright, indirect light — east or north windows work great.",
    icon: <Sun className="w-5 h-5 text-[#0E542C]" />,
    color: "bg-[#CDE7D7]",
  },
  {
    title: "Clean the leaves",
    desc: "Dust blocks light. Wipe leaves with a damp cloth every 2–3 weeks.",
    icon: <Leaf className="w-5 h-5 text-[#0E542C]" />,
    color: "bg-[#F2FBF6]",
  },
  {
    title: "Watch the temperature",
    desc: "Most houseplants like 18–26°C and don't like sudden drafts.",
    icon: <Thermometer className="w-5 h-5 text-[#0E542C]" />,
    color: "bg-white",
  },
];

const Tips = () => {
  return (
    <section className="py-10 lg:py-14 bg-[#E7F4EC]">
      <div className="max-w-6xl mx-auto px-4">
        {/* header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-[#0E542C] font-semibold">
              Plant care tips
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0E542C]">
              Keep your greens happy 🌱
            </h2>
            <p className="text-base text-[#0E542C]/70 mt-2 max-w-2xl">
              Simple guidelines for beginners. Avoid overwatering, low light and
              sudden temperature changes.
            </p>
          </div>
          {/* optional CTA */}
          <button className="btn btn-sm hidden md:inline-flex border-[#0E542C] text-[#0E542C] hover:bg-[#0E542C] hover:text-white">
            View all tips
          </button>
        </div>

        {/* tips grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {tips.map((tip, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-[#CDE7D7] shadow-sm hover:shadow-md transition duration-200 p-4 flex flex-col gap-3"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${tip.color}`}
              >
                {tip.icon}
              </div>
              <div>
                <h3 className="font-semibold text-[#0E542C]">{tip.title}</h3>
                <p className="text-sm text-[#0E542C]/70 mt-1">{tip.desc}</p>
              </div>
              <span className="text-xs text-[#0E542C] mt-auto cursor-pointer hover:underline">
                Learn more →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tips;
