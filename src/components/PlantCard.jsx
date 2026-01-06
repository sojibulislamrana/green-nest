import { Link } from "react-router-dom";

export default function PlantCard({ plant }) {
  return (
    <div
      className="
        card 
        bg-base-100
        border 
        border-[#CDE7D7] 
        rounded-2xl 
        shadow-sm 
        transition 
        hover:shadow-md 
        hover:-translate-y-1 
        duration-200
        h-full
      "
    >
      {/* image */}
      <figure className="px-2 pt-2">
        <img
          src={plant.image}
          alt={plant.plantName}
          className="rounded-xl h-44 w-full object-cover bg-base-200"
        />
      </figure>

      {/* body */}
      <div className="card-body gap-3 pb-4 flex flex-col">
        {/* title + meta */}
        <div>
          <h3 className="text-lg font-semibold text-[#0E542C]">
            {plant.plantName}
          </h3>
          <p className="text-xs text-[#0E542C]/60 mt-1">
            {plant.category} · {plant.careLevel}
          </p>
        </div>

        {/* price + rating */}
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-[#0E542C]">
            ${plant.price}
          </span>
          <span
            className="
              inline-flex 
              items-center 
              gap-1 
              text-xs 
              bg-[#0E542C]
              text-white
              px-2 
              py-1 
              rounded-full
            "
          >
            <span aria-hidden>⭐</span>
            {plant.rating}
          </span>
        </div>

        {/* action */}
        <div className="mt-auto pt-1">
          <Link
            to={`/plant/${plant.plantId}`}
            className="
              btn 
              btn-sm 
              w-full 
              bg-[#0E542C] 
              hover:bg-[#0c4625] 
              text-white 
              border-none 
              rounded-full
            "
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
