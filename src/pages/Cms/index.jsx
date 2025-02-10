import React from 'react';
import { Box, Typography } from '@mui/material';
import useCmsContent from './hooks/useCmsContent';

const Cms = () => {
  const { contentLoading, cmsContent } = useCmsContent();

  return (
    <Box className="">
      {contentLoading ? (
        <Box> Loading......</Box>
      ) : (
        <Box>
          <Typography className="">{cmsContent?.[0]?.title}</Typography>
          <Box dangerouslySetInnerHTML={{ __html: cmsContent?.[0]?.content }} />
        </Box>
      )}
    </Box>
  );
};

export default Cms;
