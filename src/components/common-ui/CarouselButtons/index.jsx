import React from 'react';
import { ArrowDotLeftIcon, ArrowDotRightIcon } from '../../../assets/icons';
import { StyledSliderButton, SliderButtonWrapper } from './style';

const DotButton = (props) => {
  const { children, ...restProps } = props;

  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <button type="button" {...restProps}>
      {children}
    </button>
  );
};

const PrevButton = (props) => {
  const { children, ...restProps } = props;

  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <StyledSliderButton className="embla__button embla__button--prev" type="button" {...restProps}>
      <ArrowDotLeftIcon className="embla__button__svg" />
      {children}
    </StyledSliderButton>
  );
};

const NextButton = (props) => {
  const { children, ...restProps } = props;

  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <StyledSliderButton className="embla__button embla__button--next" type="button" {...restProps}>
      <ArrowDotRightIcon className="embla__button__svg" />
      {children}
    </StyledSliderButton>
  );
};

const SliderButtonBox = (props) => {
  const { children, ...restProps } = props;

  return (
    // eslint-disable-next-line react/jsx-props-no-spreading
    <SliderButtonWrapper {...restProps}>{children}</SliderButtonWrapper>
  );
};

export { SliderButtonBox, PrevButton, NextButton, DotButton };
