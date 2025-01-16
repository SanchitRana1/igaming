/* eslint-disable computed-property-spacing */
import React from 'react';
import { Box, CardContent, useMediaQuery } from '@mui/material';
import i18next from 'i18next';
import { getCmsData } from '../../../helpers/helper';

const BonusContent = ({ bannerDetails }) => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const isIpadVertical = useMediaQuery('(min-width: 768px) and (max-width: 1024px) and (orientation: portrait)');
  return (
    <CardContent>
      <Box className="img-box">
        {isMobile || isIpadVertical ? (
          bannerDetails?.mobileContent?.[i18next?.language] ? (
            getCmsData(bannerDetails?.mobileContent?.[i18next?.language])
          ) : (
            <picture>
              {/* FOR MOBILE VIEWPORT */}
              <source
                srcSet={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/bonus-img-1.png'}
                media="(max-width: 899.98px)"
              />
              {/* FOR IPAD VERTICAL VIEWPORT */}
              <source
                srcSet={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/bonus-img-1.png'}
                media="(max-width: 1024.98px)"
              />
              <img src={bannerDetails?.bannerMobUrl || '/assets/images/stock-images/bonus-img-1.png'} alt="Banner" />
            </picture>
          )
        ) : bannerDetails?.desktopContent?.[i18next?.language] ? (
          getCmsData(bannerDetails?.desktopContent?.[i18next?.language])
        ) : (
          <picture>
            {/* FOR IPAD HORIZONTAL VIEWPORT */}
            <source
              srcSet={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/bonus-img-1.png'}
              media="(max-width: 1366.98px)"
            />
            {/* FOR DESKTOP VIEWPORT */}
            <source srcSet={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/bonus-img-1.png'} />
            <img src={bannerDetails?.bannerDeskUrl || '/assets/images/stock-images/bonus-img-1.png'} alt="Banner" />
          </picture>
        )}
      </Box>
    </CardContent>
  );
};
export default BonusContent;
