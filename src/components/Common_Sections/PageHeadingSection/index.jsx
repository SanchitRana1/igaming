import React from 'react';
import { Box, Typography } from '@mui/material';
import PageHeadingWrapper from './style';

const PageHeadingSection = ({ pageHeadingText, pageHeadingImgSrc, pageHeadingIcon }) => {
  console.log();

  return (
    <PageHeadingWrapper className="page-heading-wrapper">
      <Box className="page-heading-section">
        <Box className="page-heading-wrap">
          <Box className="page-heading-box">
            <Typography variant="h1" className="page-heading-text">
              {pageHeadingText}
            </Typography>

            <Box className="img-box">
              {pageHeadingImgSrc && <img src={pageHeadingImgSrc} alt="img" />}
              {pageHeadingIcon && pageHeadingIcon}
            </Box>
          </Box>
        </Box>
      </Box>
    </PageHeadingWrapper>
  );
};

export default PageHeadingSection;
