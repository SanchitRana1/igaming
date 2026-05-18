import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Markets from './Markets';
import DataNotFound from '../../../../components/Common_UI/DataNotFound/DataNotFound';
import { compareInString, logData } from '../../../../helpers/helper';
import { decodeSocketData } from '../../../../helpers/decompressSocketData';
import { updateSingleMatchMarket } from '../../../../helpers/sportsBookHelper';
import logging from '../../../../utils/Logging';
import {
  getSingleEventStart,
  getSingleEventMarketStart,
  selectMarketCategory,
  loadMoreMarketsStart,
  marketTabChangeLoadingStart,
} from '../../../../redux-saga/sportsbook/singleEvent/singleEvent.redux';
import { singleEventdisableMarketAndOutcomes } from '../../../../helpers/dashboardSocketHandler';
import CustomTabs from '../../../../components/Common_UI/CustomTabs/CustomTabs';
import ScoreCard from '../../../../components/Common_Sections/ScoreCardSection';
import { liveTrackerSports } from '../../shared/sportsConfig';
import sportsbookSocketInstance from '../../../../helpers/socketInstance';

const MatchContent = ({ singleEvent, singleEventMarket, marketIds, fromTab }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const isConnectionActive = useSelector((state) => state.sportsbook.setting.isConnectionActive);
  const marketCategories = useSelector((state) => state.sportsbook.singleEvent.marketCategories);
  const marketLoading = useSelector((state) => state.sportsbook.singleEvent.marketLoading);
  const currentPage = useSelector((s) => s.sportsbook.singleEvent.singleMarketCurrentPage);
  const totalPage = useSelector((s) => s.sportsbook.singleEvent.singleMarketTotalPage);
  const selectedMarketCategory = useSelector((s) => s.sportsbook.singleEvent.selectedMarketCategory);
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;

  const [matchDetails, setMatchDetails] = useState(null);
  const [matchMarket, setMatchMarket] = useState({
    marketIds: [],
    markets: {},
  });
  const socketData = useRef({
    socket: null,
    matchRoomId: null,
    socketPayload: null,
  });

  const matchTransition = useRef(0);
  const msgNumber = useRef(0);

  const isLive = compareInString(singleEvent?.status, '1');
  const betStatus = isConnectionActive === false ? false : `${matchDetails?.betStatus}` === '1';

  useEffect(() => {
    if (!isConnectionActive) {
      const markets = singleEventdisableMarketAndOutcomes({
        markets: matchMarket.markets,
        marketIds: matchMarket.marketIds,
      });
      setMatchMarket((current) => ({ ...current, markets }));
    }
  }, [isConnectionActive, matchMarket.markets, matchMarket.marketIds]);

  useEffect(() => {
    if (!singleEventMarket || Object.keys(singleEventMarket).length === 0) return;

    setMatchDetails(singleEvent);
    setMatchMarket((prev) => {
      const newMarkets = { ...prev.markets, ...singleEventMarket };

      const newMarketIds = [...new Set([...prev.marketIds, ...(marketIds || [])])];

      return {
        markets: newMarkets,
        marketIds: newMarketIds,
      };
    });
  }, [singleEventMarket, marketIds, singleEvent]);

  // // // Initial fetch for all markets
  // useEffect(() => {
  //   if (
  //     singleEvent?.matchId &&
  //     environment === 'staging'
  //     // &&
  //     // !preventAutoMarketLoad
  //   ) {
  //     dispatch(
  //       getSingleEventMarketStart({
  //         matchId: singleEvent.matchId,
  //         sportId: singleEvent.sportId,
  //         tournamentId: singleEvent.tournamentId,
  //         isLive,
  //         categoryId: 'All',
  //         page: 1,
  //         pageSize: 1000,
  //       })
  //     );
  //     dispatch(selectMarketCategory({ categoryId: 'All', isLive }));
  //   }
  // }, [
  //   singleEvent?.matchId,
  //   // preventAutoMarketLoad,
  //   dispatch,
  //   isLive,
  //   singleEvent?.sportId,
  //   singleEvent?.tournamentId,
  // ]);

  // Load more markets on pagination
  const handleLoadMoreMarkets = useCallback(() => {
    if (!matchDetails || currentPage >= totalPage) return;
    dispatch(
      loadMoreMarketsStart({
        matchId: matchDetails.matchId,
        sportId: matchDetails.sportId,
        tournamentId: matchDetails.tournamentId,
        isLive: compareInString(singleEvent.status, '1'),
        categoryId: selectedMarketCategory,
        page: currentPage + 1,
        pageSize: 4,
      })
    );
  }, [dispatch, matchDetails, currentPage, totalPage, singleEvent?.status, selectedMarketCategory]);

  // Handle incoming socket messages
  const socketHandler = useCallback(
    (data) => {
      const decompressedData = decodeSocketData(data);
      const {
        market: newMarket,
        betStatus: BetStatus,
        currentState,
        isLive: isMatchLive,
        matchTime,
        score,
        matchScoreResult,
        totalMarket,
        group = null,
        messageNumber = 0,
      } = decompressedData.data;
      const { type = null } = decompressedData;

      if (type === 'transition' && matchTransition.current === 0) {
        dispatch(getSingleEventStart({ matchId: singleEvent?.matchId, isLive: true }));
        window.history.replaceState(
          null,
          'Betski',
          `${window.location.pathname}?matchId=${singleEvent?.matchId}&isLive=true&providerMatchId=${singleEvent?.providerMatchId}`
        );
        matchTransition.current = 1;
        return;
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
        // if (!type) {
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
          if (typeof isMatchLive === 'boolean') {
            matchData.isLive = isMatchLive;
            dataUpdated = true;
          }
          if (matchTime) {
            matchData.matchTime = matchTime;
            dataUpdated = true;
          }

          if (score) {
            // console.log('Score Update:', score);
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
        // }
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

  // Manage socket connection
  useEffect(() => {
    let { socket, matchRoomId, socketPayload } = socketData.current;
    if (socket && matchRoomId && socketPayload) {
      roomActions(socket, matchRoomId, socketPayload, 'leaveroom');
    }

    if (singleEvent && Object.keys(singleEventMarket).length) {
      socketData.current.socket = sportsbookSocketInstance();
      socketData.current.matchRoomId = `${singleEvent.sportId}-${singleEvent.tournamentId}-${singleEvent.matchId}`;
      socketData.current.socketPayload = socketData.current.matchRoomId;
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
    if (!matchDetails) return;
    dispatch(marketTabChangeLoadingStart());
    setMatchMarket((current) => ({ ...current, markets: {}, marketIds: [] }));

    if (value === 'All' && environment === 'staging') {
      dispatch(
        getSingleEventMarketStart({
          matchId: matchDetails.matchId,
          sportId: matchDetails.sportId,
          tournamentId: matchDetails.tournamentId,
          isLive,
          categoryId: 'All',
          page: 1,
          pageSize: 4,
        })
      );
      dispatch(selectMarketCategory({ categoryId: 'All', isLive }));
      return;
    }

    const selectedCategory = marketCategories.find((cat) => cat.marketCategoryId === value);
    if (selectedCategory) {
      dispatch(
        getSingleEventMarketStart({
          matchId: matchDetails.matchId,
          sportId: matchDetails.sportId,
          tournamentId: matchDetails.tournamentId,
          isLive,
          categoryId: selectedCategory.marketCategoryId,
          page: 1,
          pageSize: 1000,
        })
      );
      dispatch(selectMarketCategory({ categoryId: selectedCategory.marketCategoryId, isLive }));
    }
  };

  const showOnlyAllTab = String(fromTab) === '2';

  const linkGamesTab =
    // showOnlyAllTab
    //   ? [environment === 'staging' && { label: t('ALL'), value: 'All' }].filter(Boolean)
    //   :
    [
      // environment === 'staging' && {
      //   label: t('ALL'),
      //   value: 'All',
      // },
      ...marketCategories.map((cat) => ({
        label: cat.name[i18n.language] || cat.name.en,
        value: cat.marketCategoryId,
      })),
    ].filter(Boolean);

  const linkGamesTabPanel =
    // showOnlyAllTab
    // ? [
    //     environment === 'staging' && {
    //       content: (
    //         <Markets
    //           singleEventMarket={matchMarket?.markets}
    //           marketIds={matchMarket?.marketIds}
    //           isLive={isLive}
    //           betStatus={betStatus}
    //           onLoadMore={handleLoadMoreMarkets}
    //           showLoadMore={currentPage < totalPage}
    //           providerMatchId={singleEvent?.providerMatchId}
    //           matchDetails={matchDetails}
    //           categoryName="All"
    //         />
    //       ),
    //       value: 'All',
    //     },
    //   ].filter(Boolean)
    // :
    [
      // environment === 'staging' && {
      //   content: (
      //     <Markets
      //       singleEventMarket={matchMarket?.markets}
      //       marketIds={matchMarket?.marketIds}
      //       isLive={isLive}
      //       betStatus={betStatus}
      //       onLoadMore={handleLoadMoreMarkets}
      //       showLoadMore={currentPage < totalPage}
      //       providerMatchId={singleEvent?.providerMatchId}
      //       matchDetails={matchDetails}
      //       categoryName="All"
      //     />
      //   ),
      //   value: 'All',
      // },
      ...marketCategories.map((cat) => ({
        content: (
          <Markets
            singleEventMarket={matchMarket?.markets}
            marketIds={matchMarket?.marketIds}
            isLive={isLive}
            betStatus={betStatus}
            onLoadMore={handleLoadMoreMarkets}
            showLoadMore={false}
            providerMatchId={singleEvent?.providerMatchId}
            matchDetails={matchDetails}
            categoryName={cat.name.en}
          />
        ),
        value: cat.marketCategoryId,
      })),
    ].filter(Boolean);
  return matchDetails?.currentState !== 'ended' ? (
    <>
      {!showOnlyAllTab && !isMobile && <ScoreCard matchDetails={matchDetails} />}
      {!showOnlyAllTab && isMobile && !liveTrackerSports.includes(singleEvent?.sportId) && (
        <ScoreCard matchDetails={matchDetails} />
      )}

      {showOnlyAllTab ? (
        <div className="outright-markets-wrapper">
          <Markets
            singleEventMarket={matchMarket?.markets}
            marketIds={matchMarket?.marketIds}
            isLive={isLive}
            betStatus={betStatus}
            onLoadMore={handleLoadMoreMarkets}
            showLoadMore={false}
            providerMatchId={singleEvent?.providerMatchId}
            matchDetails={matchDetails}
            categoryName="All"
          />
        </div>
      ) : marketCategories.length === 0 && !marketLoading ? (
        <Box mt={2}>
          <DataNotFound label={t('noMarketsFound')} />
        </Box>
      ) : (
        <CustomTabs
          tabs={linkGamesTab}
          tabPanels={linkGamesTabPanel}
          defaultValue="All"
          value={selectedMarketCategory || 'All'}
          onChange={handleCategoryChange}
          useButtonTabs
          loading={marketLoading}
        />
      )}
    </>
  ) : (
    <Typography textAlign="center" variant="h6">
      {t('MATCH_ENDED')}
    </Typography>
  );
};

export default MatchContent;
