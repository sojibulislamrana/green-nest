import React, { useEffect, useState } from "react";
import PlantCard from "../components/PlantCard";

export default function Plants() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/plants.json")
      .then((res) => res.json())
      .then((data) => {
        setPlants(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("plants fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">All Plants</h1>
        <p className="text-base-content/60 mt-1">
          Currently available plants:  {plants.length}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {plants.length > 0 ? (
          plants
            .sort((a, b) => (b.rating || 0) - (a.rating || 0))
            .map((p) => <PlantCard key={p.plantId} plant={p} />)
        ) : (
          <div className="col-span-full text-center py-10 text-base-content/50">
            No plants found.
          </div>
        )}
      </div>
    </div>
  );
}
