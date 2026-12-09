import React, { useEffect, useRef, useState } from "react";

function useInView(ref) {
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (isVisible || typeof IntersectionObserver === "undefined") {
      return;
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, ref]);

  return isVisible;
}

function getHiddenTransform({ bottom, top, left, right, distance }) {
  if (bottom) return `translate3d(0, ${distance}, 0)`;
  if (top) return `translate3d(0, -${distance}, 0)`;
  if (left) return `translate3d(-${distance}, 0, 0)`;
  if (right) return `translate3d(${distance}, 0, 0)`;
  return "none";
}

export function Fade({
  children,
  bottom = false,
  top = false,
  left = false,
  right = false,
  duration = 1000,
  distance = "20px",
}) {
  const ref = useRef(null);
  const isVisible = useInView(ref);

  const style = {
    opacity: isVisible ? 1 : 0,
    transform: isVisible
      ? "translate3d(0, 0, 0)"
      : getHiddenTransform({ bottom, top, left, right, distance }),
    transition: `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`,
    willChange: "opacity, transform",
  };

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
}

export function Slide({
  children,
  bottom = false,
  top = false,
  left = false,
  right = false,
  duration = 1000,
  distance = "100%",
}) {
  const ref = useRef(null);
  const isVisible = useInView(ref);

  const style = {
    overflow: "hidden",
  };

  const innerStyle = {
    transform: isVisible
      ? "translate3d(0, 0, 0)"
      : getHiddenTransform({ bottom, top, left, right, distance }),
    transition: `transform ${duration}ms ease-out`,
    willChange: "transform",
  };

  return (
    <div ref={ref} style={style}>
      <div style={innerStyle}>{children}</div>
    </div>
  );
}
