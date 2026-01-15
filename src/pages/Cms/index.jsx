import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { isObject } from 'lodash';
import CMSWrapper from './style';
import CMSPageTextContent from './constant';
import useCmsContent from './hooks/useCmsContent';

const Cms = () => {
  const { contentLoading, cmsContent } = useCmsContent();
  const { i18n } = useTranslation();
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
                  {isObject(cmsContent?.[0]?.title) ? cmsContent?.[0]?.title?.[i18n.language] : cmsContent?.[0]?.title}
                </Typography>
              </Box>

              <Box
                className="text-box"
                dangerouslySetInnerHTML={{
                  __html: isObject(cmsContent?.[0]?.content)
                    ? cmsContent?.[0]?.content?.[i18n.language]
                    : cmsContent?.[0]?.content,
                }}
              />
            </Box>
          )}
        </Box>
      </Box>
    </CMSWrapper>
  );
};

export default Cms;
