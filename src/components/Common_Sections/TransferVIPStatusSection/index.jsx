import React from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import LandingSimpleBannerSection from '../LandingSimpleBannerSection';
import transferVIPStatusBannerContent from './constant';
import TransferVIPStatusWrapper from './style';

const TransferVIPStatusSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { titleText, subtitleText, paraText, btnText, characterImgSrc, bgImgSrc, bgMobileImgSrc } =
    transferVIPStatusBannerContent;

  return (
    <TransferVIPStatusWrapper className="transfer-vip-status-wrapper">
      <Box className="transfer-vip-status-section">
        <Box className="transfer-vip-status-wrap">
          <LandingSimpleBannerSection
            titleText={titleText}
            subtitleText={subtitleText}
            paraText={paraText}
            btnText={btnText}
            characterImgSrc={characterImgSrc}
            bgImgSrc={isMobile ? null : bgImgSrc}
            bgMobileImgSrc={isMobile ? bgMobileImgSrc : null}
            onClick={() => window.Intercom('show')}
          />
        </Box>
      </Box>
    </TransferVIPStatusWrapper>
  );
};

export default TransferVIPStatusSection;
