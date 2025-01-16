import React from 'react';
import { Box, SvgIcon, Typography } from '@mui/material';
import { HeadingSportsbookSliderWrapper } from './style';

const HeadingSportsbookSlider = ({ headingIcon, headingName, labelName }) => (
  <HeadingSportsbookSliderWrapper>
    <Box className="heading-box">
      <SvgIcon component="div">{headingIcon}</SvgIcon>
      <Typography variant="h2">{headingName}</Typography>
    </Box>
    <Typography variant="h6" className="label-text">
      {labelName}
    </Typography>
    {/* <Typography variant="button" className="text-btn">
      See All
    </Typography> */}
  </HeadingSportsbookSliderWrapper>
);
export default HeadingSportsbookSlider;
