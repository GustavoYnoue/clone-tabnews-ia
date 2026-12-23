"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [finished]);

  if (!size || finished) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
      // Ao terminar, libera o canvas de tela cheia e o listener de resize.
      onConfettiComplete={() => setFinished(true)}
      style={{ position: "fixed" }}
      aria-hidden="true"
    />
  );
}
