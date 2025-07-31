import React from 'react';
import { Box } from '@mui/material';
import LandingSimpleBannerSection from '../LandingSimpleBannerSection';
import transferVIPStatusBannerContent from './constant';
import TransferVIPStatusWrapper from './style';

const TransferVIPStatusSection = () => {
  const { titleText, subtitleText, paraText, btnText, characterImgSrc, bgImgSrc, bgCircle } =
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
            bgImgSrc={bgImgSrc}
            bgCircle={bgCircle}
            onClick={() => window.Intercom('show')}
          />
        </Box>
      </Box>
    </TransferVIPStatusWrapper>
  );
};

export default TransferVIPStatusSection;
