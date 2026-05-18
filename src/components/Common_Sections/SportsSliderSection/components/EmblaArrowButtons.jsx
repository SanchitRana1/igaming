import React, { useCallback, useEffect, useState } from "react";
import { EmblaArrowButtons } from "./style";
import ChevronLeftIcon from "../../../../assets/icons/Chevron-Left";
import ChevronRightIcon from "../../../../assets/icons/Chevron-Right";

export const usePrevNextButtons = (emblaApi) => {
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true);
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true);

  const onPrevButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollPrev();
  }, [emblaApi]);

  const onNextButtonClick = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback((emblaInstance) => { // Renamed parameter
    setPrevBtnDisabled(!emblaInstance.canScrollPrev());
    setNextBtnDisabled(!emblaInstance.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect(emblaApi);
    emblaApi.on("reInit", onSelect).on("select", onSelect);
  }, [emblaApi, onSelect]);

  return {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  };
};

const PrevButton = (props) => {
  const { children, ...restProps } = props;

  return (
    <EmblaArrowButtons
      className="embla__button embla__button--prev"
      type="button"
      {...restProps}
    >
      <ChevronLeftIcon />
      {children}
    </EmblaArrowButtons>
  );
};

const NextButton = (props) => {
  const { children, ...restProps } = props;

  return (
    <EmblaArrowButtons
      className="embla__button embla__button--next"
      type="button"
      {...restProps}
    >
      <ChevronRightIcon />
      {children}
    </EmblaArrowButtons>
  );
};

export { PrevButton, NextButton };
