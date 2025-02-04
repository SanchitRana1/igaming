import { useEffect, useRef } from 'react';

const usePrevious = (newValue) => {
  const value = useRef();

  useEffect(() => {
    value.current = newValue;
  }, [ newValue ]);

  return value.current;
};

export default usePrevious;
