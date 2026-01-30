import { useDroppable } from "@dnd-kit/core";
import { useShortlist } from "../../context/ShortlistContext";

export default function ShortlistTray() {
  const { shortlist, remove } = useShortlist();
  const { setNodeRef, isOver } = useDroppable({ id: "shortlist" });

  return (
    <div
      ref={setNodeRef}
      className={`fixed bottom-6 right-6 w-80 rounded-2xl p-4
      backdrop-blur bg-black/70 border border-white/10
      transition ${isOver ? "scale-105" : ""}`}
    >
      <h4 className="text-sm mb-3 text-accent">
        My Shortlist ({shortlist.length})
      </h4>

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {shortlist.map((item) => (
          <div
            key={item.id}
            className="flex justify-between text-sm bg-white/5 px-3 py-2 rounded-lg"
          >
            <span>{item.goal}</span>
            <button onClick={() => remove(item.id)}>✕</button>
          </div>
        ))}
      </div>

      {shortlist.length > 0 && (
        <button className="w-full mt-4 py-2 rounded-xl bg-primary font-semibold">
          Send My Shortlist
        </button>
      )}
    </div>
  );
}
