import React from 'react';
import { Box, Typography } from '@mui/material';
import CMSWrapper from './style';
import CMSPageTextContent from './constant';
import useCmsContent from './hooks/useCmsContent';

const Cms = () => {
  const { contentLoading, cmsContent } = useCmsContent();

  return (
    <CMSWrapper className="cms-wrapper">
      <Box className="cms-section">
        <Box className="cms-wrap">
          {contentLoading ? (
            <Box> Loading......</Box>
          ) : (
            <Box className="cms-box">
              <Box className="heading-text-box" sx={{ backgroundImage: `url(${CMSPageTextContent.bgImgSrc})` }}>
                <Typography variant="h1" className="heading-text">
                  {cmsContent?.[0]?.title}
                </Typography>
              </Box>

              <Box className="text-box" dangerouslySetInnerHTML={{ __html: cmsContent?.[0]?.content }} />
            </Box>
          )}
        </Box>
      </Box>
    </CMSWrapper>
  );
};

export default Cms;
