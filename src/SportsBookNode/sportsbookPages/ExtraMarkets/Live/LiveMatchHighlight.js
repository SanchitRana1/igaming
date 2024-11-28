import React, { useEffect, useMemo } from "react";

import { isMobile } from "react-device-detect";
import { Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import useStyles from "../ExtraMarkets.styles";
import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";
import { statusCode , SoccerStatsImage, matchStatsTranslation } from "../../../utils/common/constants";
import {
  getName,
  getProviderTeamId,
  getTeamImage,
  getTeamName
} from "../../../utils/common/functions";
import LocationFlag from "../../../components/LocationFlag";
import MatchTime from "../../../components/MatchTime";
import TeamImg from "../../../components/TeamImg";
import { getStreamDataSuccess } from "../../../../redux-saga/redux/stream/index";

const { flagsData } = await import("../../../utils/common/flags.js");
const LiveMatchHighlight = ({ selectedMatch }) => {
  const dispatch = useDispatch();
  const { language } = useSelector((state) => state.sportbook.languages);
  const classes = useStyles();
  const navigate = useNavigate();
  const { t } = useTranslation()
  const match = useSelector(
    (state) => state.sportbook.extraMarkets.matchDetails
  );
  const { matchStats } = useSelector(
    (state) => state.sportbook.extraMarkets
  );
  const resultP =
    match?.matchScoreResult?.filter((res) => getName(res.type, "en") === "P") ||
    [];
  const resultFT =
    match?.matchScoreResult?.filter(
      (res) => getName(res.type, "en") === "FT"
    ) || [];
  const resultsRemaining =
    match?.matchScoreResult?.filter(
      (res) =>
        getName(res.type, "en") !== "FT" && getName(res.type, "en") !== "P"
    ) || [];

  useEffect(() => {
    let timer;
    if (match?.statusCode === statusCode.ended) {
      timer = setTimeout(() => {
        navigate(SPORTBOOK_ROUTES.HOMEPAGE);
      }, 1000);
    }
    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [match.feedProvider, match.status, match?.statusCode, navigate]);

  const handleLinkClick = (e) => {
    e.stopPropagation();
    dispatch(
      getStreamDataSuccess({ video_url: match?.videoUrl, teams: match?.teams })
    );
  };


  const getMatchState = (matchStats) => {
    const homeTeamStats = {}
    const awayTeamStats = {}
    for (const key in matchStats) {

      if (key.includes("home")) homeTeamStats[key.replace("home", "")] = matchStats[key]
      if (key.includes("away")) awayTeamStats[key.replace("away", "")] = matchStats[key]

    }
    return { homeTeamStats, awayTeamStats }
  }

  const { homeTeamStats, awayTeamStats } = useMemo(() => getMatchState(matchStats), [matchStats])

  return (
    <Grid className={classes.liveMatchBanner}>
        <Grid className={classes.sportsCardHeader}>
          <Grid className={classes.sportsLeft}>
            <div className={classes.locationFlagWrap}>
              <LocationFlag
                locationId={
                  flagsData[getName(selectedMatch?.country?.countryName, "en")]
                }
              />
            </div>
            <Typography>
              {getName(selectedMatch?.country?.countryName, language)}
            </Typography>
            <span>
              <img
                src="/images/sportsbook/match-right-arrow.svg"
                alt="Events"
              />
            </span>
            <Typography>
              {getName(selectedMatch?.tournament?.tournamentName, language)}
            </Typography>


          </Grid>
          <Grid >
            {match?.videoUrl && !isMobile && (
              <Grid
                onClick={handleLinkClick}
                to="#"
                className={classes.videoIcon}
              >

                <img
                  src="/images/sportsbook/yellow-video-icon.svg"
                  alt="Video"
                />
                <Typography className={classes.liveStreamText}>
                  {t("SPORTSEVENTS.WATCH_LIVE_STREAM")}
                </Typography>
              </Grid>
            )}
          </Grid>
        </Grid>

        <Grid className={classes.liveMatchTime}>
          <Grid>
            <img src="/images/sportsbook/live-yellow-icon.svg" alt="Live" height="22px" width="22px" />
          </Grid>
          <Typography>
            <MatchTime
              matchCurrentTime={match?.matchTime}
              status={match?.status}
            />
          </Typography>
        </Grid>
        <Grid container className={classes.liveTeamDetails}>
          <Grid
            container
            className={classes.liveTeamLeftWrap}
            item
            lg={12}
            sm={12}
            md={12}
            spacing={2}
          >
            <Grid className={`${classes.liveTeamLeft} `} lg={3} md={3} sm={4} >
              <TeamImg id={getProviderTeamId(selectedMatch?.teams, "home")} imageUrl={getTeamImage(selectedMatch?.teams, "home")} />
              <Typography>
                {getTeamName(selectedMatch?.teams, "home", language)}
              </Typography>
              <Grid className={classes.statsWrapper}>
                {
                  Object?.keys(homeTeamStats)?.map((homeKey) =>
                    <Grid className={classes.showCards} key={homeKey}>
                      <img src={SoccerStatsImage[homeKey]} alt="" />
                      <Typography className={classes.cardsData}>{!isMobile ?
                        `${t(matchStatsTranslation[homeKey])}` : `  ${homeTeamStats?.[homeKey]}`}</Typography>

                      {!isMobile && <span className={classes.matchStats}> {homeTeamStats?.[homeKey]}</span>}
                    </Grid>
                  )
                }
              </Grid>
            </Grid>
            <Grid
              lg={6}
              sm={4}
              md={6}
              className={classes.liveScore}
              item
            >
              {resultFT?.length ? (
                <Grid item className={classes.remainingResultScore}>
                    <Typography className={`${classes.finalScore}`}>
                      {resultFT?.[0]?.score?.split(":")[0] || ""}
                    </Typography>
                    <Typography className={classes.liveMatchTime}>

                      <img
                        src="/images/sportsbook/live-white-icon.svg"
                        alt="Video"
                      />

                    </Typography>
                    <Typography className={`${classes.finalScore}`}>
                      {resultFT?.[0]?.score?.split(":")[1] || ""}
                    </Typography>
                  </Grid>
              ) : null}

              {resultP?.length ? (
                <Grid item display="flex" className={classes.resultScore}>
                    <Typography className={`${classes.finalScore} ${classes.matchScore}`}>
                      {resultP?.[0]?.score?.split(":")?.[0] || ""}
                    </Typography>
                    <Typography className={classes.liveMatchTime}> P </Typography>
                    <Typography className={`${classes.finalScore} ${classes.matchScore}`}>
                      {resultP?.[0]?.score?.split(":")?.[1] || ""}
                    </Typography>
                  </Grid>
              ) : null}

              <Grid maxWidth="100%" justifyContent="center">
                {resultsRemaining.length
                  ? resultsRemaining?.map(({ score, type }, index) => {
                    const homeScore = score?.split(":")?.[0];
                    const awayScore = score?.split(":")?.[1];
                    return (
                      <Grid key={`${type?.en  }${  index}`} item className={classes.remainingResultScore}>

                          <Typography className={`${classes.finalScore} ${classes.matchScore}`}>{homeScore || ""}</Typography>
                          <Typography className={classes.liveMatchTime}>
                            {getName(type, language)}
                          </Typography>
                          <Typography className={`${classes.finalScore} ${classes.matchScore}`}>{awayScore || ""}</Typography>
                        </Grid>
                    );
                  })
                  : null}
              </Grid>
            </Grid>
            <Grid className={classes.liveAwayTeam} lg={3} md={3}
              sm={4}>
              <div>
                <TeamImg id={getProviderTeamId(selectedMatch?.teams, "away")} imageUrl={getTeamImage(selectedMatch?.teams, "away")} />
              </div>
              <Typography>
                {getTeamName(selectedMatch?.teams, "away", language)}
              </Typography>

              <Grid className={classes.statsWrapper}>
                {Object?.keys(awayTeamStats)?.map((awayKey) =>
                  <Grid className={classes.showCardsLeft} key={awayKey}>
                    <Typography className={classes.cardsAwayTeamData}>{!isMobile ?
                      <>
                        {!isMobile && <span className={`${classes.matchStats} ${classes.matchStatsAway}`}> {awayTeamStats?.[awayKey]}</span>}
                        {t(matchStatsTranslation[awayKey])}
                      </>
                      : ` ${awayTeamStats?.[awayKey]}`}</Typography>

                    <img src={SoccerStatsImage[awayKey]} alt="" />
                  </Grid>
                )
                }


              </Grid>
            </Grid>
          </Grid>
        </Grid>


        {/* <Grid container  item
        lg={12}
        spacing={2}>
          <Grid lg={4}>

            <Grid>
               <img src="/images/sportsbook/Rectangle-Red.svg" alt="" />
            <Typography>Red Card</Typography>
            </Grid>
          </Grid>

          <Grid lg={4}></Grid>
          </Grid> */}
      </Grid>
  );
};

export default LiveMatchHighlight;
