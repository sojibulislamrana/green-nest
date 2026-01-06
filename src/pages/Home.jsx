import { useEffect, useState } from "react";
import HeroSlider from "../components/HeroSlider";
import PlantCard from "../components/PlantCard";
import Tips from "../components/Tips";
import Experts from "../components/Experts";
import ExtraEcoIdeas from "../components/ExtraEcoIdeas";
import PlantOfTheWeek from "../components/PlantOfTheWeek";

export default function Home() {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    fetch("/plants.json")
      .then((r) => r.json())
      .then(setPlants);
  }, []);

  return (
    <div className="space-y-10">
      <HeroSlider />

      <section className="lg:p-14">
        <h2 className="text-2xl font-bold mb-4">Top Rated Indoor Plants</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants
            .sort((a, b) => (b.rating || 0) - (a.rating || 0))
            .slice(0, 6)
            .map((p) => (
              <PlantCard key={p.plantId} plant={p} />
            ))}
        </div>
      </section>
      <PlantOfTheWeek></PlantOfTheWeek>
      <Tips />
      <Experts />
      <ExtraEcoIdeas />
    </div>
  );
}
