import React, { useEffect, useRef, useState } from 'react';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomSectionHeading from '../../Common_UI/CustomSectionHeading/CustomSectionHeading';
import WinningListCard from './components/WinningListCard';
import DotIcon from '../../../assets/icons/Dot';
import winningListSliderTextContent from './constant';
import WinningListSliderWrapper from './style';
import CasinoBetDetailsModal from '../../../pages/Casino/BetsTableSection/components/CasinoBetDetailsModal';

// const transformSimpleBets = (betslipList) => betslipList;

const WinningListSliderSection = ({ winningListSlider = winningListSliderTextContent.winningListSlider }) => {
  const { t } = useTranslation();
  const { bets, recentCasinoWins, recentCasinoWinsLoading } = useSelector((state) => state.casino.casinoBets);
  const [selectedBet, setSelectedBet] = useState(null);

  // const transformed = useMemo(() => transformSimpleBets(bets), [bets]);

  // commented for testing
  // const [latestBetId, setLatestBetId] = useState(null);
  // const [displayedBets, setDisplayedBets] = useState(bets);

  const [displayedBets, setDisplayedBets] = useState([]);
  const queueRef = useRef([]);
  const isAnimatingRef = useRef(false);

  // Process queue
  const processNext = () => {
    if (isAnimatingRef.current || queueRef.current.length === 0) return;

    const next = queueRef.current.shift();
    if (!next) return;

    // setDisplayedBets((prev) => [{ ...next, isNew: true }, ...prev]);
    // isAnimatingRef.current = true;
    setDisplayedBets((prev) => [next, ...prev]);

    if (next.isNew) {
      isAnimatingRef.current = true;
    }

    // release after animation ends
    // setTimeout(() => {
    //   isAnimatingRef.current = false;
    //   processNext();
    // }, 700);
  };

  //  useEffect(() => {
  //   if (bets && bets.length > 0) {
  //     // If first load, populate with all wins
  //     if (displayedBets.length === 0) {
  //       const initial = bets
  //         .map((b) => {
  //           const winObj = b?.betInfo?.find(
  //             (obj) => obj.actionType?.toLowerCase() === "win" && Number(obj?.amount) > 0
  //           );
  //           return winObj ? { ...b, winObj, isNew: false } : null;
  //         })
  //         .filter(Boolean);

  //       setDisplayedBets(initial);
  //       return;
  //     }

  //     // Otherwise, process only the latest one
  //     const latest = bets[0];
  //     const winObj = latest?.betInfo?.find(
  //       (obj) => obj.actionType?.toLowerCase() === "win" && Number(obj?.amount) > 0
  //     );
  //     if (!winObj) return;

  //     const latestKey = `${latest.roundId}-${winObj?.createdAt}`;
  //     const existingKeys = displayedBets.map(
  //       (b) => `${b.roundId}-${b.winObj?.createdAt}`
  //     );

  //     if (!existingKeys.includes(latestKey)) {
  //       queueRef.current.push({ ...latest, winObj });
  //       processNext();
  //     }
  //   }
  // }, [bets]);

  useEffect(() => {
    if (!recentCasinoWins || recentCasinoWins.length === 0) return;

    // checking for first load
    if (displayedBets.length > 0) return;

    const initial = recentCasinoWins
      .map((b) => {
        const winObj = b?.betInfo?.find((obj) => obj.actionType?.toLowerCase() === 'win' && Number(obj?.amount) > 0);
        return winObj ? { ...b, winObj, isNew: false } : null;
      })
      .filter(Boolean);

    setDisplayedBets(initial);
  }, [recentCasinoWins]);

  useEffect(() => {
    if (!bets || bets.length === 0) return;
    if (displayedBets.length === 0) return;
    // if (bets && bets.length > 0) {
    // If first load, populate with all wins
    // if (displayedBets.length === 0) {
    //   const initial = bets
    //     .map((b) => {
    //       const winObj = b?.betInfo?.find(
    //         (obj) => obj.actionType?.toLowerCase() === 'win' && Number(obj?.amount) > 0
    //       );
    //       return winObj ? { ...b, winObj, isNew: false } : null;
    //     })
    //     .filter(Boolean);

    //   setDisplayedBets(initial);
    //   return;
    // }

    // Otherwise, enqueue ALL new wins not yet in displayedBets
    const existingKeys = new Set([
      ...displayedBets.map((b) => `${b.roundId}-${b.winObj?.createdAt}`),
      ...queueRef.current.map((b) => `${b.roundId}-${b.winObj?.createdAt}`),
    ]);

    const newWins = bets
      .map((b) => {
        const winObj = b?.betInfo?.find((obj) => obj.actionType?.toLowerCase() === 'win' && Number(obj?.amount) > 0);
        return winObj ? { ...b, winObj } : null;
      })
      .filter(Boolean)
      .filter((b) => !existingKeys.has(`${b.roundId}-${b.winObj?.createdAt}`));

    if (newWins.length > 0) {
      // queueRef.current.push(...newWins);
      const latest = newWins[0];
      queueRef.current.push({ ...latest, isNew: true });

      // Push the rest without animation
      if (newWins.length > 1) {
        queueRef.current.push(...newWins.slice(1).map((b) => ({ ...b, isNew: false })));
      }
      // queueRef.current.push(...newWins.map((b) => ({ ...b, isNew: true })));
    }
    processNext();
    // }
  }, [bets]);

  return (
    <WinningListSliderWrapper className="winning-list-slider-wrapper">
      <Box className="winning-list-slider-section">
        <Box className="winning-list-slider-wrap">
          <Box className="winning-list-slider-box">
            {winningListSlider.length > 0 && (
              <>
                <CustomSectionHeading headingIcon={<DotIcon />} headingText={t('recentWins')} />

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
                        {recentCasinoWinsLoading ? (
                          [...Array(15)].map((_, idx) => (
                            <Box key={`skeleton-${idx}`} className="embla__slide">
                              <WinningListCard loading={recentCasinoWinsLoading} />
                            </Box>
                          ))
                        ) : (
                          <>
                            {displayedBets.map((wins, index) => {
                              const winObj = wins?.winObj;
                              const betKey = `${wins.roundId}-${winObj?.createdAt || index}`;
                              return (
                                <Box
                                  key={betKey}
                                  className={`embla__slide ${wins.isNew ? 'fade-in-animation' : ''}`}
                                  onAnimationEnd={() => {
                                    // remove isNew after animation ends
                                    setDisplayedBets((prev) =>
                                      prev.map((b) =>
                                        b.roundId === wins.roundId && b.winObj?.createdAt === winObj?.createdAt
                                          ? { ...b, isNew: false }
                                          : b
                                      )
                                    );
                                    isAnimatingRef.current = false;
                                    processNext();
                                  }}
                                >
                                  <WinningListCard
                                    winningListImgSrc={
                                      wins?.thumbnailUrl?.s1 ||
                                      wins?.thumbnailUrl?.s2 ||
                                      wins?.thumbnailUrl?.s3 ||
                                      wins?.thumbnailUrl?.s4 ||
                                      wins?.thumbnailUrl
                                    }
                                    loading={recentCasinoWinsLoading}
                                    userNameText={wins?.username}
                                    isPrivate={wins?.isPrivate}
                                    amountText={winObj?.amount}
                                    currency={winObj?.currencySymbol}
                                    onClick={() => {
                                      setSelectedBet(wins);
                                    }}
                                  />
                                </Box>
                              );
                            })}
                          </>
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </Box>
      <CasinoBetDetailsModal open={selectedBet} bet={selectedBet} onClose={() => setSelectedBet(null)} />
    </WinningListSliderWrapper>
  );
};

export default WinningListSliderSection;
