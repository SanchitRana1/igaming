import React, { useCallback, useEffect, useRef, useState } from "react";

import { Box, Grid, useMediaQuery } from "@mui/material";
import { useLocation } from "react-router-dom";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { useTheme } from "@mui/material/styles";

import useStyles from "./ExtraMarkets.styles";
import LiveMatches from "./LiveMatches";
import MarketWrap from "./MarketWrap";
import { getLiveMatchesStart } from "../../../redux-saga/redux/matches/index";
import Tracker from "./Tracker";
import SportsSelect from "../../components/SportsSelect";
import { closeChannels } from "../../../redux-saga/redux/common/index";
import { compareInString } from "../../utils/common/functions";
import { FEEDPROVIDER, pollingTime } from "../../utils/common/constants";
import { resetExtraMarket } from "../../../redux-saga/redux/extraMarkets/index";

const ExtraMarkets = () => {
  const theme = useTheme();
  const isDownLg = useMediaQuery(theme.breakpoints.down("xl"));
  const location = useLocation();
  const dispatch = useDispatch();
  const queryParams = new URLSearchParams(location.search);
  const matchId = queryParams.get("matchId");
  const sportId = queryParams.get("sportId");
  const isLive = queryParams.get("isLive") === "true";
  const feedProvider = queryParams.get("feedProvider");
  const providerMatchId = queryParams.get("providerMatchId");

  const match = location?.state?.data
    ? location?.state?.data
    : { matchId, sportId, isLive, feedProvider, providerMatchId };

  const liveMatchInterval = useRef();

  const [selectedSport, setSelectedSport] = useState(null);

  const fetchLiveMatches = (sport, page) => {
    liveMatchInterval.current && clearInterval(liveMatchInterval.current);
    dispatch(
      getLiveMatchesStart({
        sportId: sport?.sportId,
        isLive: true,
        page: page || 1,
        limit: 3
      })
    );
    liveMatchInterval.current = setInterval(() => {
      dispatch(
        getLiveMatchesStart({
          sportId: sport?.sportId,
          isLive: true,
          page: page || 1,
          limit: 3,
          loadingFalse: true
        })
      );
    }, pollingTime);
  };
  const selectSport = useCallback(
    (sport) => {
      setSelectedSport(sport);
      fetchLiveMatches(sport, 1);
    },
    [dispatch]
  );

  const classes = useStyles();

  useEffect(() => () => {
    liveMatchInterval.current && clearInterval(liveMatchInterval.current);
    dispatch(closeChannels({ matchType: "singleMatch" }));
    dispatch(resetExtraMarket());
  }, []);

  return (
    <Box className={classes.extraMarketContainer}>
      <Grid container spacing={2} className={classes.extraMarketContent}>
        {!isMobile ? (
          <Grid
            className={classes.sportsFilterCol}
            item
            lg={12}
            xl={12}
            xs={12}
          >
            <SportsSelect
              extraMarketSelectedSport={match}
              selectedSport={selectedSport}
              selectSport={selectSport}
            />
          </Grid>
        ) : null}
        {!isMobile ? (
          <Grid
            item
            lg={match?.isLive ? 6 : 4}
            xl={3}
            xs={12}
            className={classes.liveMatchesCol}
          >
            <LiveMatches
              selectedSport={selectedSport || {}}
              fetchLiveMatches={fetchLiveMatches}
            />
          </Grid>
        ) : null}
        <Grid
          paddingTop={0}
          item
          spacing={2}
          container
          lg={match?.isLive ? 6 : 8}
          className={classes.extraMarketColWrap}
          xl={9}
          xs={12}
          id={isDownLg ? "extramarketcontainer" : ""}
        >
          <Grid
            className={classes.extraMarketCol}
            item
            lg={12}
            xl={match?.isLive ? 8 : 12}
            xs={12}
            id={isDownLg ? "" : "extramarketcontainer"}
          >
            <MarketWrap matchId={match?.matchId} match={match} />
          </Grid>
          {match?.isLive &&
            !isMobile &&
            compareInString(match?.feedProvider, FEEDPROVIDER.BETBALANCER) ? (
            <Grid item lg={12} xl={4} xs={12} className={classes.widgetCol}>
              <Tracker matchId={match?.providerMatchId} />
            </Grid>
          ) : null}
        </Grid>
      </Grid>
    </Box>
  );
}

export default ExtraMarkets
