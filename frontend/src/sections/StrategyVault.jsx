import { useState } from "react";
import { DndContext } from "@dnd-kit/core";

import { portfolioItems } from "../data/portfolio";
import { useShortlist } from "../context/ShortlistContext";

import StrategyFilter from "../components/portfolio/StrategyFilter";
import StrategyCard from "../components/portfolio/StrategyCard";
import FeaturedCase from "../components/portfolio/FeaturedCase";
import ShortlistTray from "../components/portfolio/ShortlistTray";

export default function StrategyVault() {
  const [active, setActive] = useState("All");
  const { add } = useShortlist();

  const filtered =
    active === "All"
      ? portfolioItems
      : portfolioItems.filter((i) => i.category === active);

  return (
    <DndContext
      onDragEnd={(event) => {
        if (event.over?.id === "shortlist") {
          add(event.active.data.current);
        }
      }}
    >
      <section className="py-24 px-6 md:px-16">
        <h2 className="text-center mb-6">The Strategy Vault</h2>
        <p className="text-center max-w-xl mx-auto mb-16">
          Every video is built to solve a specific marketing objective.
        </p>

        <StrategyFilter active={active} setActive={setActive} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          <FeaturedCase />

          {filtered.map((item) => (
            <div
              key={item.id}
              className="transition-all duration-500 ease-out
                         opacity-0 translate-y-4 animate-fadeIn"
            >
              <StrategyCard item={item} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="btn-primary">
            Request a Video Like This
          </button>
        </div>
      </section>

      {/* 🔥 FLOATING DROP ZONE */}
      <ShortlistTray />
    </DndContext>
  );
}
