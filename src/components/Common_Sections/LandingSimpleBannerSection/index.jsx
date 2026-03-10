import React from 'react';
import { Box, Typography } from '@mui/material';
import { useImageWithFallback } from '@helpers/helper';
import LandingSimpleBannerWrapper from './style';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomSkeleton from '../../Common_UI/CustomSkeleton';

const LandingSimpleBannerSection = (props) => {
  const {
    bgImgSrc,
    bgMobileImgSrc,
    titleText,
    subtitleText,
    paraText,
    statisticsData,
    customContent,
    btnText,
    isButtonVisible = true,
    onClick,
    characterImgSrc,
    bgCircle,
    buttonType = 'primary',
    sx,
    loading = false,
    homepage,
  } = props;

  const resolvedBgImgSrc = useImageWithFallback(bgImgSrc);
  const resolvedBgMobileImgSrc = useImageWithFallback(bgMobileImgSrc);

  return (
    <LandingSimpleBannerWrapper
      className="landing-simple-banner-wrapper"
      sx={sx}
      onClick={homepage ? onClick : undefined}
    >
      <Box className="landing-simple-banner-section">
        <Box className="landing-simple-banner-wrap">
          <Box className="landing-simple-banner-box">
            {loading ? (
              <Box className="bg-img-box bg-mobile-img-box">
                <CustomSkeleton />
              </Box>
            ) : (
              <>
                {resolvedBgImgSrc && (
                  <Box className="bg-img-box" sx={{ backgroundImage: `url(${resolvedBgImgSrc})` }} />
                )}
                {resolvedBgMobileImgSrc && (
                  <Box className="bg-mobile-img-box" sx={{ backgroundImage: `url(${resolvedBgMobileImgSrc})` }} />
                )}
                {customContent || (
                  <Box className="text-box">
                    {titleText && (
                      <Typography variant="h2" className="title-text">
                        {titleText}
                      </Typography>
                    )}

                    {subtitleText && (
                      <Typography variant="h5" className="subtitle-text">
                        {subtitleText}
                      </Typography>
                    )}

                    {paraText && (
                      <Typography component="p" className="para-text">
                        {paraText}
                      </Typography>
                    )}

                    {statisticsData && statisticsData.length > 0 && (
                      <Box className="statistics-wrap">
                        {statisticsData.map((stat, index) => (
                          <Box key={index} className="statistics-box">
                            <Typography variant="h3" className="statistics-text">
                              {stat.statisticsText}
                            </Typography>
                            <Typography component="p" className="statistics-label-text">
                              {stat.statisticsLabelText}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    )}

                    {isButtonVisible && btnText && (
                      <CustomButton onClick={onClick} buttonType={buttonType}>
                        {btnText}
                      </CustomButton>
                    )}
                  </Box>
                )}

                {characterImgSrc && (
                  <Box className="img-box">
                    <img src={characterImgSrc} alt="Character" />
                    <Box component="span" className="bg-circle" sx={{ background: `${bgCircle}` }} />
                  </Box>
                )}
              </>
            )}
          </Box>
        </Box>
      </Box>
    </LandingSimpleBannerWrapper>
  );
};

export default LandingSimpleBannerSection;
