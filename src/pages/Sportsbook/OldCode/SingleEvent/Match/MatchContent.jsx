import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import MatchDetail from './MatchDetail';
import Markets from './Markets';
import { compareInString, logData } from '../../../../helpers/helper';
import MarketFilters from './MarketFilters';
import { liveMatchSingleEvent, preMatchSingleEvent } from '../../../../utils/socket.config';
import decompressSocketData from '../../../../helpers/decompressSocketData';
import { updateSingleMatchMarket } from '../../../../helpers/sportsBookHelper';
import sportsbookSocketInstance from '../../../../helpers/socketInstance';
import logging from '../../../../utils/Logging';
import { getSingleEventStart } from '../../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import { singleEventdisableMarketAndOutcomes } from '../../../../helpers/dashboardSocketHandler';

const MatchContent = ({ singleEvent, singleEventMarket, marketIds }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isConnectionActive = useSelector((state) => state.sportsbook.setting.isConnectionActive);
  const [ matchDetails, setMatchDetails ] = useState(null);
  const matchTransition = useRef(0);
  const [ matchMarket, setMatchMarket ] = useState({
    marketIds: [],
    markets: {},
  });
  const socketData = useRef({
    socket: null,
    matchRoomId: null,
    socketPayload: null,
  });
  const isLive = compareInString(matchDetails?.status, '1');
  const betStatus = isConnectionActive === false ? false : `${ matchDetails?.betStatus }` === '1';
  const msgNumber = useRef(0);

  useEffect(() => {
    if (!isConnectionActive) {
      const markets = singleEventdisableMarketAndOutcomes({
        markets: matchMarket.markets,
        marketIds: matchMarket.marketIds,
      });
      setMatchMarket((current) => ({ ...current, markets }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ isConnectionActive ]);

  useEffect(() => {
    matchTransition.current = 0;
    setMatchDetails(singleEvent);
    setMatchMarket({
      markets: singleEventMarket,
      marketIds,
    });
  }, [ singleEvent, singleEventMarket, marketIds ]);

  const socketHandler = useCallback((data) => {
    const decompressedData = decompressSocketData(data);
    const {
      matchMarkets: newMarket,
      betStatus: BetStatus,
      currentState,
      isLive: isMatchLive,
      matchTime,
      score,
      matchScoreResult,
      totalMarket,
      type = null,
      group = null,
      messageNumber = 0,
    } = decompressedData.data;

    if (type === 'transition') {
      if (matchTransition.current === 0) {
        dispatch(getSingleEventStart({ matchId: singleEvent?.matchId, isLive: true }));
        window.history.replaceState(
          null,
          'Yeet',
          `${ window.location.pathname }?matchId=${ singleEvent?.matchId }&isLive=true&providerMatchId=${ singleEvent?.providerMatchId }`
        );
        matchTransition.current = 1;
        return;
      }
    }

    if (logging.sportsbookLog) {
      logData(decompressedData.data);
    }

    // if (+messageNumber < msgNumber.current) {
    //   console.log('Incorrect data, Message Number', decompressedData.data)
    // }

    // if (+messageNumber >= msgNumber.current || type === 'betstop') {
    // if (+messageNumber !== 0) {
    //   msgNumber.current = +messageNumber;
    // }
    let updateData = false;
    if (type === 'betstop' && +messageNumber >= msgNumber.current) {
      updateData = true;
    }
    if (type !== 'betstop') {
      updateData = true;
    }
    if (updateData) {
      msgNumber.current = +messageNumber;
      if (newMarket) {
        setMatchMarket(({ markets, marketIds: Ids }) => {
          const {
            tempMarkets,
            marketIds: tempMarketIds,
            isMarketUpdated,
          } = updateSingleMatchMarket(markets, newMarket, Ids, type, group, messageNumber);

          if (isMarketUpdated) {
            return { markets: tempMarkets, marketIds: tempMarketIds };
          }
          return { markets, marketIds: Ids };
        });
      }
      if (!type) {
        setMatchDetails((currentMatchDetails) => {
          let dataUpdated = false;
          const matchData = {
            ...currentMatchDetails,
          };
          if (BetStatus || BetStatus === 0) {
            matchData.betStatus = BetStatus;
            dataUpdated = true;
          }
          if (currentState) {
            matchData.currentState = currentState;
            dataUpdated = true;
          }
          if (isMatchLive || typeof isMatchLive === 'boolean') {
            matchData.isLive = isMatchLive;
            dataUpdated = true;
          }
          if (matchTime) {
            matchData.matchTime = matchTime;
            dataUpdated = true;
          }
          if (score) {
            matchData.score = score;
            dataUpdated = true;
          }
          if (totalMarket) {
            matchData.totalMarket = totalMarket;
            dataUpdated = true;
          }
          if (matchScoreResult) {
            matchData.matchScoreResult = matchScoreResult;
            dataUpdated = true;
          }
          return dataUpdated ? matchData : currentMatchDetails;
        });
      }
    }
    // } else {
    //   console.log(
    //     'Rejected message',
    //     messageNumber,
    //     '-',
    //     msgNumber.current,
    //     decompressedData.data,
    //     `#${ newMarket?.market?.providerMarketId }` || 'market not found',
    //     '-',
    //     newMarket?.outcomes?.[ 0 ]?.specialBetValue
    //   );
    // }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const roomActions = useCallback(
    (socket, matchRoomId, socketPayload, action) => {
      if (action === 'joinroom') {
        socket.emit('joinroom', socketPayload, () => {});
        socket.on(matchRoomId, (data) => {
          socketHandler(data);
        });
      }
      if (action === 'leaveroom') {
        socket.emit('leaveroom', socketPayload, () => {});
        socket.off(matchRoomId, () => {});
      }
    },
    [ socketHandler ]
  );

  useEffect(() => {
    let { socket, matchRoomId, socketPayload } = socketData.current;
    if (socket && matchRoomId && socketPayload) {
      roomActions(socket, matchRoomId, socketPayload, 'leaveroom');
    }
    if (singleEvent && Object.keys(singleEventMarket).length) {
      socketData.current.socket = sportsbookSocketInstance();
      socketData.current.matchRoomId = `${ isLive ? liveMatchSingleEvent : preMatchSingleEvent }/${ singleEvent.sportId }${ singleEvent.tournamentId }${ singleEvent.matchId }`;
      socketData.current.socketPayload = JSON.stringify([ socketData.current.matchRoomId ]);
      socket = socketData.current.socket;
      matchRoomId = socketData.current.matchRoomId;
      socketPayload = socketData.current.socketPayload;
      roomActions(socket, matchRoomId, socketPayload, 'joinroom');
    }
    return () => {
      if (socket && matchRoomId && socketPayload) {
        roomActions(socket, matchRoomId, socketPayload, 'leaveroom');
      }
    };
  }, [ singleEvent, isLive, singleEventMarket, roomActions ]);

  return matchDetails?.currentState !== 'ended' ? (
    <>
      <MatchDetail
        isLive={isLive}
        matchDate={matchDetails?.matchDate || ''}
        teams={matchDetails?.teams}
        score={matchDetails?.score}
        matchStatus={matchDetails?.currentState || ''}
        matchScore={matchDetails?.matchScoreResult || []}
        matchTime={matchDetails?.matchTime}
        countryName={matchDetails?.country?.countryName?.en || ''}
      />
      <MarketFilters matchId={matchDetails?.matchId} isLive={isLive} />
      <Markets
        singleEventMarket={matchMarket?.marketIds?.length ? matchMarket.markets : singleEventMarket}
        marketIds={matchMarket?.marketIds?.length ? matchMarket.marketIds : marketIds}
        isLive={isLive}
        betStatus={betStatus}
      />
    </>
  ) : (
    <Typography textAlign="center" variant="h6">
      {t('SBhome.MATCH_ENDED')}
    </Typography>
  );
};

export default MatchContent;
