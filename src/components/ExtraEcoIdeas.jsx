import React from "react";

const ideas = [
  {
    title: "Reuse plastic pots",
    desc: "Clean and reuse old nursery pots for propagations instead of buying new ones.",
    tag: "Beginner friendly",
  },
  {
    title: "Make your own compost",
    desc: "Use kitchen scraps + dry leaves to create organic matter for your plants.",
    tag: "Low cost",
  },
  {
    title: "Collect rainwater",
    desc: "Plants love chlorine-free water. Store in a clean container.",
    tag: "Plant safe",
  },
  {
    title: "Buy local plants",
    desc: "Support local growers and reduce transport emissions.",
    tag: "Sustainable",
  },
];

const ExtraEcoIdeas = () => {
  return (
    <section className="py-10 lg:py-14 bg-[#E7F4EC]">
      <div className="max-w-6xl mx-auto px-4">
        {/* header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-[#0E542C] font-semibold">
              Extra eco ideas
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0E542C]">
              Grow green, shop greener ♻️
            </h2>
            <p className="text-base text-[#0E542C]/65 mt-2 max-w-2xl">
              A plant shop can be eco, too — reduce waste, reuse soil and make
              smarter watering choices.
            </p>
          </div>
          <button className="btn btn-sm hidden md:inline-flex border-[#147543] text-[#0E542C] hover:bg-[#0E542C] hover:text-white">
            Share your idea
          </button>
        </div>

        {/* ideas grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {ideas.map((idea, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-[#CDE7D7] shadow-sm hover:shadow-md transition duration-200 p-4 flex flex-col gap-3"
            >
              <span className="text-[10px] uppercase tracking-wide text-[#0E542C] font-semibold bg-[#CDE7D7] px-2 py-1 rounded-full w-fit">
                {idea.tag}
              </span>
              <h3 className="font-semibold text-[#0E542C]">{idea.title}</h3>
              <p className="text-sm text-[#0E542C]/70">{idea.desc}</p>
              <button className="text-xs text-[#0E542C] mt-auto w-fit hover:underline">
                Learn how →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExtraEcoIdeas;
