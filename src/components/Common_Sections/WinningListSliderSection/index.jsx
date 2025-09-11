import React, { useEffect, useState } from 'react';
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
  // const [latestBetId, setLatestBetId] = useState(null);
  const [displayedBets, setDisplayedBets] = useState(bets);

  // useEffect(() => {
  //   if (bets && bets.length > 0) {
  //     const latest = bets[0];
  //     const winObj = latest?.betInfo?.find(
  //       (obj) => obj.actionType?.toLowerCase() === "win"
  //     );

  //     if (!winObj) return;

  //     const latestKey = `${latest.roundId}-${winObj?.createdAt}`;

  //     // if the latest bet is not already in the displayed list, prepend it
  //     if (!displayedBets.some(b => `${b.roundId}-${b.winObj?.createdAt}` === latestKey)) {
  //       setDisplayedBets(prev => [
  //         { ...latest, winObj, isNew: true }, // mark as new
  //         ...prev,
  //       ]);
  //     }
  //   }
  // }, [bets]);
  useEffect(() => {
    if (bets && bets.length > 0) {
      // Initialize with all bets if displayedBets is empty
      if (displayedBets.length === 0) {
        const initial = bets
          ?.map((b) => {
            const winObj = b?.betInfo?.find((obj) => obj.actionType?.toLowerCase() === 'win');
            return winObj ? { ...b, winObj, isNew: false } : null;
          })
          .filter(Boolean);

        setDisplayedBets(initial);
        return;
      }

      // Otherwise only add the newest one
      const latest = bets[0];
      const winObj = latest?.betInfo?.find((obj) => obj.actionType?.toLowerCase() === 'win');
      if (!winObj) return;

      const latestKey = `${latest.roundId}-${winObj?.createdAt}`;
      const existingKeys = displayedBets.map((b) => `${b.roundId}-${b.winObj?.createdAt}`);

      if (!existingKeys.includes(latestKey)) {
        setDisplayedBets((prev) => [
          { ...latest, winObj, isNew: true }, // only this one animates
          ...prev,
        ]);
      }
    }
  }, [bets]);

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
                        {displayedBets
                          ?.filter((bet) =>
                            bet?.betInfo?.some(
                              (obj) => obj?.actionType?.toLowerCase() === 'win' && Number(obj?.amount) > 0
                            )
                          )
                          .map((wins, index) => {
                            const winIndex = wins?.betInfo?.findIndex((obj) =>
                              obj.actionType?.toLowerCase().includes('win')
                            );
                            const winObj = winIndex !== -1 ? wins?.betInfo?.[winIndex] || null : null;
                            const betKey = `${wins.roundId}-${winObj?.createdAt || index}`;
                            return (
                              <Box
                                key={betKey}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ duration: 0.5 }}
                                className={`embla__slide ${wins.isNew ? 'fade-in-animation' : ''}`}
                              >
                                {/* <WinningListCard winningListImgSrc={`${imgPath}winning-list-slider-img-${logoNum}.webp`} userNameText={`User ${logoNum}`} amountText={`$1${logoNum}.10`} /> */}
                                <WinningListCard
                                  winningListImgSrc={
                                    wins?.thumbnailUrl?.s1 ||
                                    wins?.thumbnailUrl?.s2 ||
                                    wins?.thumbnailUrl?.s3 ||
                                    wins?.thumbnailUrl?.s4 ||
                                    wins?.thumbnailUrl
                                  }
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
