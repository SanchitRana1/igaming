import { useRef, useEffect } from "react";

export const useExternalScript = (lan) => {
  const url = `https://livetracker.live/widgets/${lan || "en"}`;
  const trackerStatus = useRef(url ? "loading" : "idle");
  const loadWidgetRetries = useRef(0);
  const scriptRef = useRef(null);

  useEffect(() => {
    if (!url) {
      trackerStatus.current = "idle";
      return;
    }

    let script = document.querySelector(`script[src="${url}"]`);
    let retryTimer = null;

    const buildScript = () => {
      script = document.createElement("script");
      script.type = "application/javascript";
      script.src = url;
      script.async = true;
      script.defer = true;
      script.id = "liveTracker";
      scriptRef.current = script;
      document.body.appendChild(script);
      script.addEventListener("load", handleScript);
      script.addEventListener("error", handleScript);
    };

    const handleScript = (e) => {
      if (retryTimer) {
        clearTimeout(retryTimer);
      }
      if (e.type !== "load" && loadWidgetRetries.current < 20) {
        retryTimer = setTimeout(() => {
          script.remove();
          loadWidgetRetries.current = ++loadWidgetRetries.current;
          script.removeEventListener("load", handleScript);
          script.removeEventListener("error", handleScript);
          scriptRef.current = null;
          buildScript();
        }, 1000);
      }
      trackerStatus.current = e.type === "load" ? "loaded" : "error";
    };

    const removeExistingScript = () => {
      const scriptElements = document.querySelectorAll("script");
      for (
        let scriptCount = 0;
        scriptCount < scriptElements.length;
        scriptCount++
      ) {
        const scr = scriptElements[scriptCount];
        if (scr?.src && scr?.src?.includes("livetracker")) {
          scr.parentNode.removeChild(scr);
        }
      }
    };

    if (!script) {
      if (scriptRef.current) {
        removeExistingScript();
        scriptRef.current.remove();
        scriptRef.current.removeEventListener("load", handleScript);
        scriptRef.current.removeEventListener("error", handleScript);
      } else {
        removeExistingScript();
      }
      buildScript();
    }

    return () => {
      script.removeEventListener("load", handleScript);
      script.removeEventListener("error", handleScript);
      if (retryTimer) {
        clearTimeout(retryTimer);
      }
    };
  }, [url, lan]);

  return trackerStatus.current;
};
