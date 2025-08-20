import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
// import MatchDetail from '../../../../pages/Sportsbook/Home/Matches/MatchDetail';
import { motion } from 'framer-motion';
import sportsbookSocketInstance from '../../../../helpers/socketInstance';
import { dashboardSocketHandler, disableMarketAndOutcomes } from '../../../../helpers/dashboardSocketHandler';
import CustomSportCard from '../../../Common_UI/CustomSportCard';

const LiveMatchContent = ({ match, index, matchTitle, sportInfo }) => {
  const [matchDetails, setMatchDetails] = useState(match);
  const isConnectionActive = useSelector((state) => state.sportsbook.setting.isConnectionActive);
  // const betStatus = isConnectionActive === false ? false : `${matchDetails?.betStatus}` === '1';
  const isLive = `${matchDetails?.status}` === '1' && matchDetails?.isLive;
  const msgNumber = useRef(0);
  useEffect(() => {
    const socket = sportsbookSocketInstance();
    const matchRoomId = `${match?.sportId}-${match?.tournamentId}-${match?.matchId}`;
    const socketPayload = matchRoomId;
    socket.emit('joinroom', socketPayload, () => {});
    socket.on(matchRoomId, (data) => {
      dashboardSocketHandler(data, setMatchDetails, msgNumber);
    });
    return () => {
      socket.emit('leaveroom', socketPayload, () => {});
      socket.off(matchRoomId, () => {});
    };
  }, [match, isLive]);

  // Update match details when the match prop changes
  useEffect(() => {
    setMatchDetails(match);
  }, [match]);

  useEffect(() => {
    if (!isConnectionActive) {
      const market = disableMarketAndOutcomes(matchDetails?.matchMarkets);
      if (market) {
        setMatchDetails((current) => ({ ...current, matchMarkets: market }));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnectionActive]);

  const cardAnimation = {
    initial: {
      opacity: 0,
      x: '-100vw',
      y: '100%',
      scale: 0,
    },
    animate: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
    },
    transition: (idx) => ({
      duration: 0.5,
      ease: 'easeOut',
      delay: idx * 0.1,
    }),
  };

  return (
    <>
      {/* <MatchDetail
        matchDate={matchDetails?.matchDate}
        teams={matchDetails?.teams}
        marketsLength={matchDetails?.totalMarket || 0}
        matchId={matchDetails?.matchId}
        sportId={matchDetails?.sportId}
        isFav={!!matchDetails?.favoriteMatch?.length}
        isLive={isLive}
        providerMatchId={matchDetails?.providerMatchId}
        matchTime={matchDetails?.matchTime}
        matchStatus={matchDetails?.currentState || ''}
        countryName={matchDetails?.country?.countryName?.en || ''}
        matchDetails={matchDetails}
        betStatus={betStatus}
        matchScore={matchDetails?.score}
      /> */}
      <motion.Box
        key={matchDetails?.matchId || index}
        className="embla__slide"
        initial={cardAnimation.initial}
        animate={cardAnimation.animate}
        transition={cardAnimation.transition(index)}
      >
        <CustomSportCard
          matchTitle={matchTitle}
          // teamImgA={sports?.sportsGames?.[0]?.teamImgA}
          // teamImgB={sports?.sportsGames?.[0]?.teamImgB}
          // scoreText={sports?.sportsGames?.[0]?.scoreText}
          sportInfo={sportInfo}
          matchDate={matchDetails?.matchDate}
          teams={matchDetails?.teams}
          marketsLength={matchDetails?.totalMarket || 0}
          matchId={matchDetails?.matchId}
          sportId={matchDetails?.sportId}
          isFav={!!matchDetails?.favoriteMatch?.length}
          providerMatchId={matchDetails?.providerMatchId}
          matchTime={matchDetails?.matchTime}
          matchStatus={matchDetails?.currentState || ''}
          countryName={matchDetails?.country?.countryName?.en || ''}
          matchDetails={matchDetails}
          matchScore={matchDetails?.score}
        />
      </motion.Box>
    </>
  );
};

export default LiveMatchContent;
