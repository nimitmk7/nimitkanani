import React, { useEffect, useRef, useState } from "react";

export default function Headroom({ children }) {
  const [state, setState] = useState("unfixed");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY || window.pageYOffset || 0;

      if (currentScrollY <= 0) {
        setState("unfixed");
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setState("unpinned");
      } else if (currentScrollY < lastScrollY.current) {
        setState("pinned");
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headroomStyle =
    state === "unfixed"
      ? {
          position: "relative",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          transform: "translateY(0)",
          transition: "transform 200ms ease-in-out",
        }
      : {
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          transform:
            state === "unpinned" ? "translateY(-100%)" : "translateY(0)",
          transition: "transform 200ms ease-in-out",
        };

  return (
    <div className="headroom-wrapper">
      <div className={`headroom headroom--${state}`} style={headroomStyle}>
        {children}
      </div>
    </div>
  );
}
