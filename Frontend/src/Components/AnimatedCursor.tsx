import React, { useEffect, useState } from "react";
import { Box } from "@mui/material";

const AnimatedCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const setMousePos = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", setMousePos);
    return () => window.removeEventListener("mousemove", setMousePos);
  }, []);

  return (
    <>
      {/* Outer Glow Circle */}
      <Box
        sx={{
          width: 40,
          height: 40,
          border: "2px solid var(--primary)",
          borderRadius: "50%",
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          transform: `translate(${position.x - 20}px, ${position.y - 20}px)`,
          transition: "transform 0.15s ease-out",
          opacity: 0.5,
        }}
      />
      {/* Inner Dot */}
      <Box
        sx={{
          width: 8,
          height: 8,
          backgroundColor: "var(--primary)",
          borderRadius: "50%",
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          transform: `translate(${position.x - 4}px, ${position.y - 4}px)`,
          boxShadow: "0 0 15px var(--primary)",
        }}
      />
    </>
  );
};

export default AnimatedCursor;