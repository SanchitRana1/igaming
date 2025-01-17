import { useCallback, useEffect, useState } from 'react';

const useCaraouselButtonsActions = (emblaApi) => {
  const [ prevBtnDisabled, setPrevBtnDisabled ] = useState(true);
  const [ nextBtnDisabled, setNextBtnDisabled ] = useState(true);

  const scrollPrev = useCallback(() => {
    if (emblaApi) {
      // for (let slide = 0; slide < slidesToScrollOnClick; slide += 1) {
      emblaApi.scrollPrev();
      // }
    }
  }, [ emblaApi ]);

  const scrollNext = useCallback(() => {
    if (emblaApi) {
      // for (let slide = 0; slide < slidesToScrollOnClick; slide += 1) {
      emblaApi.scrollNext();
      // }
    }
  }, [ emblaApi ]);

  const onSelect = useCallback((emblaAPI) => {
    setPrevBtnDisabled(!emblaAPI.canScrollPrev());
    setNextBtnDisabled(!emblaAPI.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [ emblaApi, onSelect ]);

  return { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext };
};

export default useCaraouselButtonsActions;
