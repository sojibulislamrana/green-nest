import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function PlantDetails() {
  const { plantId } = useParams();

  const [plant, setPlant] = useState(null);
  const [success, setSuccess] = useState("");
  const { register, handleSubmit, reset } = useForm();

  // load plant
  useEffect(() => {
    fetch("/plants.json")
      .then((r) => r.json())
      .then((list) => {
        const found = list.find((p) => String(p.plantId) === plantId);
        setPlant(found || null);
      })
      .catch(() => setPlant(null));
  }, [plantId]);

  const onSubmit = (data) => {
    toast.success(`Consultation booked for ${data.name} ✅`);
    setSuccess(`Consultation booked for ${data.name}!`);

    // clear all fields
    reset();

    // hide inline msg
    setTimeout(() => setSuccess(""), 3500);
  };

  if (plant === null) {
    return (
      <div className="py-20 text-center text-base-content/70">
        Loading plant details…
      </div>
    );
  }

  if (!plant) {
    return (
      <div className="py-20 text-center text-red-500">Plant not found.</div>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      {/* LEFT: plant info */}
      <div className="space-y-5">
        <div className="overflow-hidden rounded-2xl bg-[#E7F4EC] border border-[#CDE7D7]">
          <img
            src={plant.image}
            alt={plant.plantName}
            className="w-full h-[380px] object-cover"
          />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-[#0E542C]">
            {plant.plantName}
          </h1>
          <p className="text-sm inline-flex items-center gap-2 bg-[#CDE7D7] text-[#0E542C] px-3 py-1 rounded-full w-fit">
            {plant.category} · Care: {plant.careLevel}
          </p>
          <p className="mt-1 text-base text-[#0E542C]/70 leading-relaxed">
            {plant.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm">
          <span className="inline-flex items-center gap-1 bg-[#0E542C] text-white px-3 py-1 rounded-full">
            ⭐ {plant.rating}
          </span>
          <span className="inline-flex items-center gap-1 bg-[#E7F4EC] text-[#0E542C] px-3 py-1 rounded-full border border-[#CDE7D7]">
            Stock: {plant.availableStock}
          </span>
          <span className="inline-flex items-center gap-1 bg-white text-[#0E542C] px-3 py-1 rounded-full border border-[#CDE7D7]">
            Provider: {plant.providerName}
          </span>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#CDE7D7] text-[#0E542C] px-4 py-2 rounded-full text-2xl font-semibold">
          ${plant.price}
          <span className="text-xs font-normal text-[#0E542C]/70">
            incl. basic care guide
          </span>
        </div>
      </div>

      {/* RIGHT: consultation form */}
      <div className="bg-base-100 border border-[#CDE7D7] rounded-2xl p-6 h-fit shadow-sm space-y-4">
        <h2 className="text-xl font-bold text-[#0E542C]">Book Consultation</h2>
        <p className="text-sm text-[#0E542C]/70">
          Tell us who you are — we’ll email you care steps and a schedule for{" "}
          <span className="font-semibold text-[#0E542C]">
            {plant.plantName}
          </span>
          . It’s free.
        </p>

        {success && (
          <div className="alert alert-success py-2 mb-1 bg-[#E7F4EC] text-[#0E542C] border-[#CDE7D7]">
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* name */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-[#0E542C]">Name</span>
            </label>
            <input
              {...register("name", { required: true })}
              placeholder="Your name"
              className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C] focus:outline-none"
            />
          </div>

          {/* email */}
          <div className="form-control">
            <label className="label">
              <span className="label-text text-[#0E542C]">Email</span>
            </label>
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="you@example.com"
              className="input input-bordered w-full border-[#CDE7D7] focus:border-[#0E542C] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="btn w-full bg-[#0E542C] hover:bg-[#0c4625] text-white border-none"
          >
            Book Now
          </button>
        </form>

        <p className="text-[11px] text-[#0E542C]/40">
          We respect your privacy. We will only send plant-care related mails.
        </p>
      </div>
    </div>
  );
}
