import React from "react";

const experts = [
  {
    name: "Rafiul Hasan",
    role: "Indoor Plant Specialist",
    exp: "7+ yrs",
    image: "/avatar.png",
  },
  {
    name: "Maya Chowdhury",
    role: "Soil & Potting Consultant",
    exp: "5+ yrs",
    image: "/avatar.png",
  },
  {
    name: "Tanvir Ahmed",
    role: "Pest & Disease Advisor",
    exp: "6+ yrs",
    image: "/avatar.png",
  },
  {
    name: "Nusrat Jahan",
    role: "Urban Balcony Stylist",
    exp: "4+ yrs",
    image: "/avatar.png",
  },
];

const Experts = () => {
  return (
    <section className="py-10 lg:py-14 bg-base-100">
      <div className="max-w-6xl mx-auto px-4">
        {/* header */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-[#0E542C] font-semibold">
              Our plant experts
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-base-content">
              Talk to plant people 🌿
            </h2>
            <p className="text-base text-base-content/60 mt-2 max-w-2xl">
              Need help with a dying monstera, root rot or repotting? Our team
              can guide you based on your light and room conditions.
            </p>
          </div>
          <button className="btn btn-sm hidden md:inline-flex border-[#147543] text-[#0E542C] hover:bg-[#0E542C] hover:text-white">
            Book a session
          </button>
        </div>

        {/* experts grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {experts.map((ex, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#E7F4EC] border border-[#CDE7D7] shadow-sm hover:shadow-md transition duration-200 p-4 flex flex-col items-center text-center gap-3"
            >
              <div className="avatar">
                <div className="w-16 h-16 rounded-full ring ring-[#147543]/30 ring-offset-[#E7F4EC] ring-offset-2 overflow-hidden bg-white">
                  <img src={ex.image} alt={ex.name} />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-base text-[#0E542C]">
                  {ex.name}
                </h3>
                <p className="text-sm text-[#0E542C]/60">{ex.role}</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-white text-[#0E542C]/70">
                Experience: {ex.exp}
              </span>
              <button className="btn btn-sm w-full mt-auto bg-[#0E542C] hover:bg-[#0c4625] text-white border-none">
                Ask a question
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experts;
