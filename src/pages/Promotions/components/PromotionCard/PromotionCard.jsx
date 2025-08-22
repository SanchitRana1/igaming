import React from 'react';
import { Box, Typography } from '@mui/material';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import dayjs from 'dayjs';
import PromotionCardWrapper from './style';

const PromotionCard = ({
  cardBgImg,
  promotionImgSrc,
  titleTextBody,
  subtitleTextBody,
  paraTextBody,
  btnTextFooter,
  titleTextFooter,
  paraTextFooter,
  dateTimeTextFooter,
  imgGlow,
  imgScale,
  handleClick,
  slugUrl,
}) => {
  console.log();
  return (
    <PromotionCardWrapper className="promotion-card" onClick={() => handleClick(slugUrl)}>
      <Box className="promotion-card-body" sx={{ backgroundImage: `url(${cardBgImg})` }}>
        <Box className="img-wrap" sx={{ filter: `${imgGlow} !important` }}>
          <Box className="img-box">
            {promotionImgSrc && (
              <img src={promotionImgSrc} alt="Thumbnail" style={{ transform: `scale(${imgScale})` }} />
            )}
          </Box>
        </Box>

        <Box className="body-text-box">
          {titleTextBody && (
            <Typography variant="h5" className="title-text">
              {titleTextBody}
            </Typography>
          )}

          {subtitleTextBody && (
            <Typography variant="h6" className="subtitle-text">
              {subtitleTextBody}
            </Typography>
          )}

          {paraTextBody && (
            <Typography variant="body1" className="para-text">
              {paraTextBody}
            </Typography>
          )}
        </Box>
      </Box>

      <Box className="promotion-card-footer">
        <Box className="footer-text-box">
          {/* {btnTextFooter && <CustomButton buttonType="primary" 
    >{btnTextFooter}</CustomButton>} */}
          {btnTextFooter && <Typography className="level-chip">{btnTextFooter}</Typography>}

          {titleTextFooter && (
            <Typography variant="h6" className="title-text">
              {titleTextFooter}
            </Typography>
          )}

          {paraTextFooter && (
            <Typography variant="body1" className="para-text">
              {paraTextFooter}
            </Typography>
          )}

          {dateTimeTextFooter && (
            <Typography variant="body1" className="date-time-text">
              {dayjs(dateTimeTextFooter).format('YYYY-MM-DD')}
            </Typography>
          )}
        </Box>
      </Box>
    </PromotionCardWrapper>
  );
};

export default PromotionCard;
