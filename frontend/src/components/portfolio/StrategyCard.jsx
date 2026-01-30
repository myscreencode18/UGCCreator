import { useRef } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

export default function StrategyCard({ item, onOpen }) {
  const videoRef = useRef(null);
 const { attributes, listeners, setNodeRef, transform } =
    useDraggable({ id: item.id, data: item });

  const style = {
    transform: CSS.Translate.toString(transform),
    touchAction: "none"
  };
  const play = () => videoRef.current?.play();
  const pause = () => videoRef.current?.pause();

  return (
    <div
     ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onMouseEnter={play}
      onMouseLeave={pause}
       onClick={() => onOpen(item)}
      className="group relative rounded-2xl overflow-hidden bg-surface border border-white/5 cursor-grab active:cursor-grabbing"
    >
      <div className="phone-frame h-full">
        <div className="phone-notch" />
        <div className="phone-screen">
          <video
            ref={videoRef}
            src={item.video}
            muted
            loop
            playsInline
            poster={item.thumb}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Retention Tag */}
      <span className="absolute top-3 left-3 bg-black/70 text-xs px-3 py-1 rounded-full">
        Retention: {item.retention}
      </span>

      {/* Strategy Overlay */}
      <div className="absolute inset-0 bg-black/65 backdrop-blur opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-5">
        <p className="text-sm text-accent mb-1">{item.goal}</p>
        <p className="text-sm">
          <strong>Hook:</strong> {item.hook}
        </p>
        <p className="text-sm text-textSecondary mt-1">
          {item.result}
        </p>
      </div>
    </div>
  );
}
