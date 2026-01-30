import { useEffect, useRef } from "react";

export default function Cursor({ children }) {
  const cursorRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const lerp = (start, end, amount) =>
      start + (end - start) * amount;

    const move = () => {
      currentX = lerp(currentX, mouseX, 0.15);
      currentY = lerp(currentY, mouseY, 0.15);

      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      requestAnimationFrame(move);
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    document.addEventListener("mousemove", onMouseMove);
    move();

    /* -----------------------
       MAGNETIC BUTTONS
    ------------------------ */
    const magneticButtons = document.querySelectorAll(".btn-primary");

    magneticButtons.forEach((btn) => {
      const onMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      };

      const onLeave = () => {
        btn.style.transform = "translate(0,0)";
      };

      btn.addEventListener("mousemove", onMove);
      btn.addEventListener("mouseleave", onLeave);

      // cleanup refs
      btn._onMove = onMove;
      btn._onLeave = onLeave;
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);

      magneticButtons.forEach((btn) => {
        btn.removeEventListener("mousemove", btn._onMove);
        btn.removeEventListener("mouseleave", btn._onLeave);
      });
    };
  }, []);

  return (
    <>
      {children}
      <div ref={cursorRef} className="cursor">
        <span ref={labelRef} className="cursor-label">PLAY</span>
      </div>
    </>
  );
}
