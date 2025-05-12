import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import usePromotionsContent from '../../hooks/usePromotionsContent';
import CMSWrapper from '../../../Cms/style';

const Cms = () => {
  const { contentLoading, promotionsContent } = usePromotionsContent();
  const navigate = useNavigate();

  return (
    <CMSWrapper className="cms-wrapper">
      <Box className="cms-section">
        <Box className="cms-wrap">
          {contentLoading ? (
            <Box> Loading......</Box>
          ) : (
            <Box className="cms-box" onClick={() => navigate(promotionsContent?.redirectUrl)}>
              <Box className="heading-text-box" sx={{ backgroundImage: `url(${promotionsContent?.imageUrl})` }}>
                <Typography variant="h1" className="heading-text">
                  {promotionsContent?.name}
                </Typography>
              </Box>

              <Box className="text-box" dangerouslySetInnerHTML={{ __html: promotionsContent?.content }} />
            </Box>
          )}
        </Box>
      </Box>
    </CMSWrapper>
  );
};

export default Cms;
