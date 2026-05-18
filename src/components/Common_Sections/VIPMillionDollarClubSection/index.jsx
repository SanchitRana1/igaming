import { Box, useMediaQuery, useTheme } from '@mui/material';
import CustomHeading from '../../Common_UI/CustomHeading/CustomHeading';
import LandingSimpleBannerSection from '../LandingSimpleBannerSection';
import vipMillionDollarClubBannerContent from './constant';
import VIPMillionDollarClubWrapper from './style';

const VIPMillionDollarClubSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { headingText, titleText, paraText, characterImgSrc, bgImgSrc, bgMobileImgSrc } =
    vipMillionDollarClubBannerContent();

  return (
    <VIPMillionDollarClubWrapper className="vip-million-dollar-club-wrapper">
      <Box className="vip-million-dollar-club-section">
        <Box className="vip-million-dollar-club-wrap">
          <CustomHeading headingText={headingText} />

          <LandingSimpleBannerSection
            titleText={titleText}
            paraText={paraText}
            characterImgSrc={isMobile ? null : characterImgSrc}
            bgImgSrc={isMobile ? null : bgImgSrc}
            bgMobileImgSrc={isMobile ? bgMobileImgSrc : null}
            isButtonVisible={false}
          />
        </Box>
      </Box>
    </VIPMillionDollarClubWrapper>
  );
};

export default VIPMillionDollarClubSection;
