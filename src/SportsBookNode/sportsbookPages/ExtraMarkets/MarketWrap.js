import React, { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { isMobile } from "react-device-detect";
import TimelineIcon from "@mui/icons-material/Timeline";
import { useTranslation } from "react-i18next";
import { Grid, Tab, Tabs } from "@mui/material";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";

import LiveMatchHighlight from "./Live/LiveMatchHighlight";
import MatchHighlight from "./MatchHighlight";
import useStyles from "./ExtraMarkets.styles";
import MarketContent from "./MarketContent";
import {
  getExtraMarketsStart,
  getSingleMatchDetailsStart
} from "../../../redux-saga/redux/extraMarkets/index";
import Tracker from "./Tracker";
import { getStreamDataSuccess } from "../../../redux-saga/redux/stream/index";
import LiveStream from "../Layout/RightSidebar/LiveStream";
import { BRANDNAME } from "../../../utils/constant";
import { extraMarketLimit } from "../../utils/common/constants";

const MarketWrap = ({ match }) => {
  const matchDetails = useSelector(
    (state) => state.sportbook.extraMarkets.matchDetails
  );
  const { isLoggedIn } = useSelector((state) => state?.sportbook?.authentication)

  const matchData = useMemo(() => ({ ...matchDetails, ...match }), [match, matchDetails]);

  const location = useLocation();
  const isShowStreamDirect = location?.state?.data?.isShowStreamDirect;
  const { t } = useTranslation();
  const classes = useStyles();
  const [extraMarketTab, setExtraMarketTab] = useState(
    isShowStreamDirect ? 1 : 0
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (match?.matchId) {
      dispatch(
        getExtraMarketsStart({
          matchId: match?.matchId,
          page: 1,
          limit: extraMarketLimit
        })
      );
      dispatch(
        getSingleMatchDetailsStart({
          isLive: match?.isLive,
          matchId: match?.matchId
        })
      );
    }
  }, [dispatch, match]);

  const handleTabChange = (event, newValue) => {
    if (isLoggedIn) {
      dispatch(
        getStreamDataSuccess({
          video_url: matchData?.videoUrl,
          teams: matchData?.teams
        })
      );
      setExtraMarketTab(newValue);
    } else {
      toast.error(t("GAME.GAME_LOGIN_MSG"), {
        id: "GAME.GAME_LOGIN_MSG"
      });
    }
  };

  return (
    <>
      {isMobile && matchData?.isLive ? (
        <Grid className={classes.trackerStreamWrapper}>
          <Tabs value={extraMarketTab} onChange={handleTabChange}>
            <Tab
              icon={<TimelineIcon />}
              value={0}
              label={t("SB_HOME.TRACKER")}
            />
            <Tab
              icon={
                <img
                  height="24"
                  width="24"
                  src={
                    extraMarketTab
                      ? "/images/sportsbook/yellow-video-icon.svg"
                      : "/images/sportsbook/television.svg"
                  }
                  alt="Events"
                />
              }
              value={1}
              label={BRANDNAME + t("SB_HOME.LIVE_STREAM")}
            />
          </Tabs>
          {extraMarketTab ? (
            <LiveStream style={classes.liveStream} enableResizing={false} />
          ) : (
            <Tracker matchId={matchData?.providerMatchId} />
          )}
        </Grid>
      ) : null}

      {matchData?.isLive ? (
        <LiveMatchHighlight selectedMatch={matchData} />
      ) : (
        <MatchHighlight selectedMatch={matchData} />
      )}

      <MarketContent Match={matchData} />
    </>
  );
};

export default React.memo(MarketWrap);
