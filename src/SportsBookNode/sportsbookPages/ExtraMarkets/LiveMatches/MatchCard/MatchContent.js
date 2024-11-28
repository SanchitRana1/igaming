import React, { memo } from "react";

import { useNavigate } from "react-router-dom";
import { Button, Grid, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { isMobile } from "react-device-detect";

import useStyles from "../../ExtraMarkets.styles";
import TeamImg from "../../../../components/TeamImg";
import MatchTime from "../../../../components/MatchTime";
import {
  getName,
  getProviderTeamId,
  getTeamImage,
  getTeamName
} from "../../../../utils/common/functions";
import { getStreamDataSuccess } from "../../../../../redux-saga/redux/stream/index";
import { SPORTBOOK_ROUTES } from "../../../../utils/common/routes";

const MatchContent = ({
  participantOne,
  participantTwo,
  participantOneId,
  participantTwoId,
  participantScore = null,
  matchFixId,
  Match
}) => {
  const navigate = useNavigate();
  const { language } = useSelector((state) => state.sportbook.languages);
  const classes = useStyles();
  const dispatch = useDispatch();
  const resultFT =
    Match?.matchScoreResult?.filter(
      (res) => getName(res.type, "en") === "FT"
    )?.[0] || {};
  const homeScore = resultFT?.score?.split(":")[0] || "";
  const awayScore = resultFT?.score?.split(":")[1] || "";



  const handleStreamClick = (e) => {
    e.stopPropagation();
    dispatch(
      getStreamDataSuccess({ video_url: Match?.videoUrl, teams: Match?.teams })
    );
    if (isMobile) {
      navigate(
        `${SPORTBOOK_ROUTES.EXTRAMARKET 
        }?matchId=${ 
        Match?.matchId 
        }&sportId=${ 
        Match?.sportId 
        }&isLive=${ 
        Match?.isLive 
        }&providerMatchId=${ 
        Match?.providerMatchId 
        }&feedProvider=${ 
        Match?.feedProvider}`,
        {
          state: {
            data: {
              ...Match,
              isShowStreamDirect: true
            }
          }
        }
      );
    }
  };
  return (
    <>
      <Grid className={classes.sportsLeagueName}>
        <Typography>
          <MatchTime
            matchCurrentTime={Match?.matchTime}
            status={Match?.status}
          />
        </Typography>
        <Grid className={classes.sportsLeagueRight}>
          <img src="/images/sportsbook/live-yellow-icon.svg" alt="Live" />
          {Match?.videoUrl && (
            <Button
              className={classes.liveStreamBtn}
              onClick={handleStreamClick}
            >
              <img src="/images/sportsbook/yellow-video-icon.svg" alt="Video" />
            </Button>
          )}
        </Grid>
      </Grid>
      <Grid className={classes.teamName}>
        <Grid className={classes.teamLeft}>

          <TeamImg id={getProviderTeamId(Match?.teams, "home")} imageUrl={getTeamImage(Match?.teams, "home")} />
          <Typography>{getTeamName(Match?.teams, "home", language)}</Typography>
        </Grid>
        <Grid className={classes.teamScoreWrap}>
          {homeScore ? (
            <Grid className={classes.teamScore}>
              <Typography>{homeScore}</Typography>
            </Grid>
          ) : null}
        </Grid>
      </Grid>
      <Grid className={classes.teamName}>
        <Grid className={classes.teamLeft}>
          <Typography>VS</Typography>
        </Grid>
      </Grid>
      <Grid className={classes.teamName}>
        <Grid className={classes.teamLeft}>
          <TeamImg id={getProviderTeamId(Match?.teams, "away")} imageUrl={getTeamImage(Match?.teams, "away")} />
          <Typography>{getTeamName(Match?.teams, "away", language)}</Typography>
        </Grid>
        <Grid className={classes.teamScoreWrap}>
          {awayScore ? (
            <Grid className={classes.teamScore}>
              <Typography>{awayScore}</Typography>
            </Grid>
          ) : null}
        </Grid>
      </Grid>
    </>
  );
};

export default memo(MatchContent);
