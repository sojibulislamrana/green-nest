import React from "react";

const HeroSlider = () => {
  return (
    <div className="relative w-full max-w-[100vw] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div className="pointer-events-auto bg-white/65 backdrop-blur-md rounded-2xl px-6 py-5 md:px-10 md:py-7 max-w-xl text-center shadow-md border border-white/40">
          <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-[#0E542C]/80 font-semibold mb-2">
            Green Nest · Indoor Plant Studio
          </p>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight text-[#0E542C]">
            Stay healthy with plants 🌿
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#0E542C]/70">
            Style your home, desk or balcony with air-purifying greens —
            delivered fresh, with care guides.
          </p>
        </div>
      </div>

      {/* carousel */}
      <div className="carousel w-full m-0 p-0">
        {/* SLIDE 1 */}
        <div id="slide1" className="carousel-item relative w-full h-[380px]">
          <img
            src="https://hips.hearstapps.com/hmg-prod/images/collection-of-beautiful-houseplants-on-wooden-table-royalty-free-image-1712685460.jpg?crop=1xw:0.84415xh;0,0.195xh"
            className="w-full h-full object-cover"
            alt="Indoor plants"
          />
          {/* arrows */}
          <div className="absolute inset-y-1/2 left-4 right-4 flex -translate-y-1/2 justify-between z-10">
            <a href="#slide4" className="btn btn-circle btn-sm md:btn-md">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle btn-sm md:btn-md">
              ❯
            </a>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/20 z-10"></div>
        </div>

        {/* SLIDE 2 */}
        <div id="slide2" className="carousel-item relative w-full h-[380px]">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/069/191/254/small/indoor-plant-collection-in-bright-sunlit-room-with-potted-and-jar-plants-photo.jpg"
            className="w-full h-full object-cover"
            alt="Indoor plant collection"
          />
          <div className="absolute inset-y-1/2 left-4 right-4 flex -translate-y-1/2 justify-between z-10">
            <a href="#slide1" className="btn btn-circle btn-sm md:btn-md">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle btn-sm md:btn-md">
              ❯
            </a>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/20 z-10"></div>
        </div>

        {/* SLIDE 3 */}
        <div id="slide3" className="carousel-item relative w-full h-[380px]">
          <img
            src="https://malaysiahomie.com/wp-content/uploads/2022/09/10spotstoplaceindoorplants-ft2-780x470.png"
            className="w-full h-full object-cover"
            alt="Plants setup"
          />
          <div className="absolute inset-y-1/2 left-4 right-4 flex -translate-y-1/2 justify-between z-10">
            <a href="#slide2" className="btn btn-circle btn-sm md:btn-md">
              ❮
            </a>
            <a href="#slide4" className="btn btn-circle btn-sm md:btn-md">
              ❯
            </a>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/20 z-10"></div>
        </div>

        {/* SLIDE 4 */}
        <div id="slide4" className="carousel-item relative w-full h-[380px]">
          <img
            src="https://images.pexels.com/photos/3076899/pexels-photo-3076899.jpeg"
            className="w-full h-full object-cover"
            alt="Plant shelf"
          />
          <div className="absolute inset-y-1/2 left-4 right-4 flex -translate-y-1/2 justify-between z-10">
            <a href="#slide3" className="btn btn-circle btn-sm md:btn-md">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle btn-sm md:btn-md">
              ❯
            </a>
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/20 z-10"></div>
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
