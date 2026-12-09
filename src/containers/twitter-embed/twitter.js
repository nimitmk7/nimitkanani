import React, { useContext, useEffect, useRef, useState } from "react";
import "./twitter.scss";
import Loading from "../loading/Loading";
import { twitterDetails } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Twitter() {
  const { isDark } = useContext(StyleContext);
  const containerRef = useRef(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    if (!twitterDetails.display || !twitterDetails.userName) {
      return;
    }

    setLoadFailed(false);

    const existingScript = document.querySelector(
      'script[src="https://platform.twitter.com/widgets.js"]',
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://platform.twitter.com/widgets.js";
      script.async = true;
      script.charset = "utf-8";
      document.body.appendChild(script);
    } else if (window.twttr?.widgets?.load && containerRef.current) {
      window.twttr.widgets.load(containerRef.current);
    }

    const timer = setTimeout(() => {
      if (
        containerRef.current &&
        !containerRef.current.querySelector("iframe")
      ) {
        setLoadFailed(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [isDark]);

  if (!twitterDetails.display) {
    return null;
  }
  if (!twitterDetails.userName) {
    console.error("Twitter username for twitter section is missing");
    return null;
  }

  return (
    <div className="tw-main-div" id="twitter" ref={containerRef}>
      <div className="centerContent">
        {loadFailed ? (
          <h2>Can't load? Check privacy protection settings</h2>
        ) : (
          <a
            key={isDark ? "dark" : "light"}
            className="twitter-timeline"
            data-height="400"
            data-theme={isDark ? "dark" : "light"}
            data-border-color="#fff"
            data-chrome="nofooter"
            href={`https://twitter.com/${encodeURIComponent(twitterDetails.userName)}`}
            rel="noopener noreferrer"
          >
            <Loading />
          </a>
        )}
      </div>
    </div>
  );
}
