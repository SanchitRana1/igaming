import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Markets from './Markets';
import { compareInString, logData } from '../../../../helpers/helper';
import { liveMatchSingleEvent, preMatchSingleEvent } from '../../../../utils/socket.config';
import decompressSocketData from '../../../../helpers/decompressSocketData';
import { updateSingleMatchMarket } from '../../../../helpers/sportsBookHelper';
import sportsbookSocketInstance from '../../../../helpers/socketInstance';
import logging from '../../../../utils/Logging';
import {
  getSingleEventStart,
  getSingleEventMarketStart,
  selectMarketCategory,
} from '../../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import { singleEventdisableMarketAndOutcomes } from '../../../../helpers/dashboardSocketHandler';
import SportsbookMarketsOddsWrapper from '../../../../components/Common_Sections/SportsbookMarketsOddsSection/style';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';

const MatchContent = ({ singleEvent, singleEventMarket, marketIds }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const isConnectionActive = useSelector((state) => state.sportsbook.setting.isConnectionActive);
  const marketCategories = useSelector((state) => state.sportsbook.singleEvent.marketCategories);
  // const selectedMarketCategory = useSelector((state) => state.sportsbook.singleEvent.selectedMarketCategory);
  const marketLoading = useSelector((state) => state.sportsbook.singleEvent.marketLoading);

  const [matchDetails, setMatchDetails] = useState(null);
  const matchTransition = useRef(0);
  const [matchMarket, setMatchMarket] = useState({
    marketIds: [],
    markets: {},
  });

  const socketData = useRef({
    socket: null,
    matchRoomId: null,
    socketPayload: null,
  });

  const isLive = compareInString(matchDetails?.status, '1');
  const betStatus = isConnectionActive === false ? false : `${matchDetails?.betStatus}` === '1';
  const msgNumber = useRef(0);

  useEffect(() => {
    if (!isConnectionActive) {
      const markets = singleEventdisableMarketAndOutcomes({
        markets: matchMarket.markets,
        marketIds: matchMarket.marketIds,
      });
      setMatchMarket((current) => ({ ...current, markets }));
    }
  }, [isConnectionActive]);

  useEffect(() => {
    matchTransition.current = 0;
    setMatchDetails(singleEvent);
    setMatchMarket((current) => ({ ...current, markets: singleEventMarket, marketIds }));
  }, [singleEvent, singleEventMarket, marketIds]);

  const socketHandler = useCallback(
    (data) => {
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
            `${window.location.pathname}?matchId=${singleEvent?.matchId}&isLive=true&providerMatchId=${singleEvent?.providerMatchId}`
          );
          matchTransition.current = 1;
          return;
        }
      }

      if (logging.sportsbookLog) {
        logData(decompressedData.data);
      }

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
            const matchData = { ...currentMatchDetails };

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
    },
    [dispatch, singleEvent]
  );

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
        socket.off(matchRoomId);
      }
    },
    [socketHandler]
  );

  useEffect(() => {
    let { socket, matchRoomId, socketPayload } = socketData.current;
    if (socket && matchRoomId && socketPayload) {
      roomActions(socket, matchRoomId, socketPayload, 'leaveroom');
    }
    if (singleEvent && Object.keys(singleEventMarket).length) {
      socketData.current.socket = sportsbookSocketInstance();
      socketData.current.matchRoomId = `${isLive ? liveMatchSingleEvent : preMatchSingleEvent}/${singleEvent.sportId}${singleEvent.tournamentId}${singleEvent.matchId}`;
      socketData.current.socketPayload = JSON.stringify([socketData.current.matchRoomId]);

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
  }, [singleEvent, isLive, singleEventMarket, roomActions]);

  const handleCategoryChange = (index, value) => {
    const selectedCategory = marketCategories.find((cat) => cat.marketCategoryId === value);
    if (selectedCategory) {
      dispatch(
        getSingleEventMarketStart({
          matchId: matchDetails?.matchId,
          sportId: matchDetails?.sportId,
          tournamentId: matchDetails?.tournamentId,
          isLive,
          categoryId: selectedCategory.marketCategoryId,
        })
      );
      dispatch(selectMarketCategory({ categoryId: selectedCategory.marketCategoryId, isLive }));
    }
  };
  const linkGamesTab = marketCategories.map((cat) => ({
    label: cat.name[i18n.language] || cat.name.en,
    value: cat.marketCategoryId,
  }));
  const linkGamesTabPanel = marketCategories.map(
    (cat) => ({
      content: (
        <Markets
          singleEventMarket={matchMarket?.markets}
          marketIds={matchMarket?.marketIds}
          isLive={isLive}
          betStatus={betStatus}
        />
      ),
      value: cat.marketCategoryId,
    }),
    [matchMarket?.markets]
  );

  return matchDetails?.currentState !== 'ended' ? (
    <SportsbookMarketsOddsWrapper className="sportsbook-markets-odds-wrapper">
      <Box className="sportsbook-markets-odds-section">
        <Box className="sportsbook-markets-odds-wrap">
          <Box className="sportsbook-markets-odds-box">
            <CustomTabs
              tabs={linkGamesTab}
              tabPanels={linkGamesTabPanel}
              defaultValue={linkGamesTab.length > 0 ? linkGamesTab[0]?.value : '0'}
              onChange={handleCategoryChange}
              useButtonTabs
              loading={marketLoading}
            />
          </Box>
        </Box>
      </Box>
    </SportsbookMarketsOddsWrapper>
  ) : (
    <Typography textAlign="center" variant="h6">
      {t('SBhome.MATCH_ENDED')}
    </Typography>
  );
};

export default MatchContent;
