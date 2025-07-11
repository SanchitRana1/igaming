import React from 'react';
import { Box } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import AutoScroll from 'embla-carousel-auto-scroll';
import WinningListSliderWrapper from './style';
import winningListSliderTextContent from './constant';
import TrophyIcon from '../../../assets/icons/Trophy';
import CustomSectionHeading from '../../Common_UI/CustomSectionHeading/CustomSectionHeading';

const WinningListSliderSection = ({ winningListSlider = winningListSliderTextContent.winningListSlider }) => {
  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const [emblaRef] = useEmblaCarousel(
    {
      slidesToScroll: 'auto',
      align: 'start',
      loop: true,
    },
    [
      AutoScroll({
        playOnInit: true,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        speed: 1.5,
        startDelay: 0,
      }),
      wheelGesturePlugin,
    ]
  );

  return (
    <WinningListSliderWrapper className="winning-list-slider-wrapper">
      <Box className="winning-list-slider-section">
        <Box className="winning-list-slider-wrap">
          <Box className="winning-list-slider-box">
            {winningListSlider.length > 0 && (
              <>
                <CustomSectionHeading headingIcon={<TrophyIcon />} headingText="Recent Big Wins" />

                <Box className="winning-list-slider-container">
                  <Box className="embla">
                    <Box className="embla__viewport" ref={emblaRef}>
                      <Box className="embla__container">
                        {winningListSlider.map((winningListCard, index) => (
                          <Box className="embla__slide" key={winningListCard.id || index}>
                            {winningListCard.winningListCardContent}
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Box>
    </WinningListSliderWrapper>
  );
};

export default WinningListSliderSection;
