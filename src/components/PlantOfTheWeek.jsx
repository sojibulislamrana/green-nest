import React from "react";

const PlantOfTheWeek = () => {
  return (
    <section className="max-w-6xl mx-auto bg-[#E7F4EC] border border-[#CDE7D7] rounded-2xl p-6 md:p-8 space-y-4">
      <p className="text-xs uppercase tracking-[0.2em] text-[#0E542C] font-semibold">
        Plant of the week
      </p>
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <img
          src="https://images.pexels.com/photos/9707379/pexels-photo-9707379.jpeg"
          alt="Snake plant"
          className="w-full max-w-[220px] rounded-2xl object-cover"
        />
        <div>
          <h3 className="text-2xl font-bold text-[#0E542C]">Snake Plant</h3>
          <p className="text-sm text-[#0E542C]/70 mt-2">
            Low-maintenance, air-purifying and perfect for bedrooms. Water once
            every 10–14 days.
          </p>
          <button className="btn mt-4 bg-[#0E542C] hover:bg-[#0c4625] text-white border-none btn-sm">
            Add to wishlist
          </button>
        </div>
      </div>
    </section>
  );
};

export default PlantOfTheWeek;
