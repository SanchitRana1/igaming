import React from 'react';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import WinningListSliderWrapper from './style';
import winningListSliderTextContent from './constant';
import TrophyIcon from '../../../assets/icons/Trophy';
import CustomSectionHeading from '../../Common_UI/CustomSectionHeading/CustomSectionHeading';
import WinningListCard from './components/WinningListCard';

const WinningListSliderSection = ({ winningListSlider = winningListSliderTextContent.winningListSlider }) => {
  console.log();
  const {
    bets,
    // loading
  } = useSelector((state) => state.casino.casinoBets);

  // console.log('bets',{bets}, bets?.filter((bet) => bet?.betInfo?.some((obj) => obj?.actionType?.toLowerCase() === 'win')));
  // mockBets.js
  // const mockBets = [
  //   {
  //     id: 1,
  //     user: 'Alice',
  //     game: 'Book of Dead',
  //     amount: 12.5,
  //     winAmount: 125.0,
  //     currency: 'USD',
  //   },
  //   {
  //     id: 2,
  //     user: 'Bob',
  //     game: 'Starburst',
  //     amount: 5.0,
  //     winAmount: 42.0,
  //     currency: 'USD',
  //   },
  //   {
  //     id: 3,
  //     user: 'Charlie',
  //     game: 'Gates of Olympus',
  //     amount: 20.0,
  //     winAmount: 210.0,
  //     currency: 'USD',
  //   },
  //   {
  //     id: 4,
  //     user: 'Dana',
  //     game: 'Sweet Bonanza',
  //     amount: 15.0,
  //     winAmount: 90.0,
  //     currency: 'USD',
  //   },
  //   {
  //     id: 5,
  //     user: 'Eli',
  //     game: 'Big Bass Bonanza',
  //     amount: 8.0,
  //     winAmount: 65.0,
  //     currency: 'USD',
  //   },
  // ];

  // const imgPath = '/assets/images/stock-images/';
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
                      {/* <Box className="embla__container">
                          {winningListSlider.map((winningListCard, index) => (
                            <Box
                              key={winningListCard.id || index}
                              initial={{ opacity: 0, x: -50 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 50 }}
                              transition={{ duration: 0.5 }}
                              className={`embla__slide ${index===0 && 'fade-in-animation'}`}
                            >
                              {winningListCard.winningListCardContent}
                            </Box>
                          ))}
                      </Box> */}
                      <Box className="embla__container">
                        {bets
                          ?.filter((bet) => bet?.betInfo?.some((obj) => obj?.actionType?.toLowerCase() === 'win'))
                          .map((wins, index) => {
                            const winIndex = wins?.betInfo?.findIndex((obj) =>
                              obj.actionType?.toLowerCase().includes('win')
                            );
                            const winObj = winIndex !== -1 ? wins?.betInfo?.[winIndex] || null : null;
                            return (
                              <Box
                                key={wins.id || index}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ duration: 0.5 }}
                                className={`embla__slide ${index === 0 && 'fade-in-animation'}`}
                              >
                                {/* <WinningListCard winningListImgSrc={`${imgPath}winning-list-slider-img-${logoNum}.webp`} userNameText={`User ${logoNum}`} amountText={`$1${logoNum}.10`} /> */}
                                <WinningListCard
                                  winningListImgSrc={wins?.thumbnailUrl || wins?.thumbnailUrl?.s1}
                                  userNameText={wins?.username}
                                  amountText={winObj?.amount}
                                  currency={winObj?.currencySymbol}
                                />
                              </Box>
                            );
                          })}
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
