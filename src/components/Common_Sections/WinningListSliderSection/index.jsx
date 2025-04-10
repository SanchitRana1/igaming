import React from 'react';
import { Box } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from "embla-carousel-auto-scroll";
import WinningListSliderWrapper from './style';
import winningListSliderTextContent from './constant';

const WinningListSliderSection = ({
  winningListSlider = winningListSliderTextContent.winningListSlider,
}) => {
  const [emblaRef] = useEmblaCarousel(
    {
      slidesToScroll: 'auto',
      align: 'start',
      loop: true,
    },
    [AutoScroll({ playOnInit: true, stopOnInteraction: false, speed: 1.5, startDelay: 0 })]
  );

  return (
    <WinningListSliderWrapper className="winning-list-slider-wrapper">
      <Box className="winning-list-slider-section">
        <Box className="winning-list-slider-wrap">
          <Box className="winning-list-slider-box">
            {winningListSlider.length > 0 && (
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
            )}
          </Box>
        </Box>
      </Box>
    </WinningListSliderWrapper>
  );
};

export default WinningListSliderSection;
