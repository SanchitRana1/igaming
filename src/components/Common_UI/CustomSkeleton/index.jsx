import React from 'react';
import SkeletonWrapper from './style';

const CustomSkeleton = ({ width, height, variant = 'rounded', animation, sx }) => {
  console.log();

  return <SkeletonWrapper width={width} height={height} variant={variant} animation={animation} sx={sx} />;
};

export default CustomSkeleton;
