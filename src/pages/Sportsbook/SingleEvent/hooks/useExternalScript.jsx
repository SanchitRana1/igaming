import { useRef, useEffect } from 'react';

const useExternalScript = (lan) => {
  const url = `https://livetracker.live/widgets/${lan || 'en'}`;
  const trackerStatus = useRef(url ? 'loading' : 'idle');
  const loadWidgetRetries = useRef(0);
  const scriptRef = useRef(null);
  // Define handleScript before buildScript to avoid use-before-define
  let retryTimer = null;
  let script = null;
  const handleScript = (e) => {
    if (retryTimer) {
      clearTimeout(retryTimer);
    }
    if (e.type !== 'load' && loadWidgetRetries.current < 20) {
      retryTimer = setTimeout(() => {
        if (script) {
          script.remove();
          script.removeEventListener('load', handleScript);
          script.removeEventListener('error', handleScript);
        }
        loadWidgetRetries.current += 1;
        scriptRef.current = null;
        // eslint-disable-next-line no-use-before-define
        buildScript();
      }, 1000);
    }
    trackerStatus.current = e.type === 'load' ? 'loaded' : 'error';
  };

  const buildScript = () => {
    script = document.createElement('script');
    script.type = 'application/javascript';
    script.src = url;
    script.async = true;
    script.defer = true;
    script.id = 'liveTracker';
    scriptRef.current = script;
    document.body.appendChild(script);
    script.addEventListener('load', handleScript);
    script.addEventListener('error', handleScript);
  };

  const removeExistingScript = () => {
    const scriptElements = document.querySelectorAll('script');
    for (let scriptCount = 0; scriptCount < scriptElements.length; scriptCount += 1) {
      const scr = scriptElements[scriptCount];
      if (scr?.src && scr?.src?.includes('livetracker')) {
        scr.parentNode.removeChild(scr);
      }
    }
  };

  useEffect(() => {
    if (!url) {
      trackerStatus.current = 'idle';
      return undefined;
    }

    script = document.querySelector(`script[src="${url}"]`);

    if (!script) {
      if (scriptRef.current) {
        removeExistingScript();
        scriptRef.current.remove();
        scriptRef.current.removeEventListener('load', handleScript);
        scriptRef.current.removeEventListener('error', handleScript);
      } else {
        removeExistingScript();
      }
      buildScript();
    }

    return () => {
      if (script) {
        script.removeEventListener('load', handleScript);
        script.removeEventListener('error', handleScript);
      }
      if (retryTimer) {
        clearTimeout(retryTimer);
      }
    };
  }, [url, lan]);

  return trackerStatus.current;
};

export default useExternalScript;
