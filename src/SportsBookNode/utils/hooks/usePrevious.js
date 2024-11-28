import { useEffect, useRef } from "react";

export const usePrevious = (newValue) => {
  const value = useRef();

  useEffect(() => {
    value.current = newValue;
  }, [newValue]);

  return value.current;
};
