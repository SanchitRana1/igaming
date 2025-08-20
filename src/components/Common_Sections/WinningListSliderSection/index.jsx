import React from 'react';
import { Box } from '@mui/material';
import WinningListSliderWrapper from './style';
import winningListSliderTextContent from './constant';
import TrophyIcon from '../../../assets/icons/Trophy';
import CustomSectionHeading from '../../Common_UI/CustomSectionHeading/CustomSectionHeading';

const WinningListSliderSection = ({ winningListSlider = winningListSliderTextContent.winningListSlider }) => {
  console.log();

  return (
    <WinningListSliderWrapper className="winning-list-slider-wrapper">
      <Box className="winning-list-slider-section">
        <Box className="winning-list-slider-wrap">
          <Box className="winning-list-slider-box">
            {winningListSlider.length > 0 && (
              <>
                <CustomSectionHeading headingIcon={<TrophyIcon />} headingText="Recent Wins" />

                <Box className="winning-list-slider-container">
                  <Box className="embla">
                    <Box className="embla__viewport">
                      <Box className="embla__container">
                          {winningListSlider.map((winningListCard, index) => (
                            <Box
                              key={winningListCard.id || index}
                              initial={{ opacity: 0, x: -50 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 50 }}
                              transition={{ duration: 0.5 }}
                              className="embla__slide"
                            >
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
