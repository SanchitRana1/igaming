import { Box } from '@mui/material';
import CustomHeading from '../../Common_UI/CustomHeading/CustomHeading';
import LandingSimpleBannerSection from '../LandingSimpleBannerSection';
import vipMillionDollarClubBannerContent from './constant';
import VIPMillionDollarClubWrapper from './style';

const VIPMillionDollarClubSection = () => {
  const { headingText, titleText, paraText, characterImgSrc, bgImgSrc } = vipMillionDollarClubBannerContent;

  return (
    <VIPMillionDollarClubWrapper className="vip-million-dollar-club-wrapper">
      <Box className="vip-million-dollar-club-section">
        <Box className="vip-million-dollar-club-wrap">
          <CustomHeading headingText={headingText} />

          <LandingSimpleBannerSection
            titleText={titleText}
            paraText={paraText}
            characterImgSrc={characterImgSrc}
            bgImgSrc={bgImgSrc}
            isButtonVisible={false}
          />
        </Box>
      </Box>
    </VIPMillionDollarClubWrapper>
  );
};

export default VIPMillionDollarClubSection;
