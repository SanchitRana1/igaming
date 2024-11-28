import React, { memo, useCallback, useMemo } from "react";

import { useDispatch, useSelector } from "react-redux";
import { Grid, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { isMobile } from "react-device-detect";

import useStyles from "./MatchRows.style";
import MatchCardTime from "../MatchCardTime/MatchCardTime";
import MatchTime from "../MatchTime";
import TeamImg from "../TeamImg/index";
import {
  getName,
  getProviderTeamId,
  getTeamImage,
  getTeamName
} from "../../utils/common/functions";
import { getStreamDataSuccess } from "../../../redux-saga/redux/stream/index";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes.js";

const MatchRowContent = ({ match, sportId }) => {
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const resultFT =
    match?.matchScoreResult?.filter(
      (res) => getName(res.type, "en") === "FT"
    ) || [];
  const resultsRemaining =
    match?.matchScoreResult?.filter(
      (res) =>
        getName(res.type, "en") !== "FT" && getName(res.type, "en") !== "P"
    ) || [];
  const resultP =
    match?.matchScoreResult?.filter((res) => getName(res.type, "en") === "P") ||
    [];
  const status = match?.status;
  const { isLive } = match;
  const teams = match?.teams;

  const handleLinkClick = (e) => {
    e.stopPropagation();
    dispatch(getStreamDataSuccess({ video_url: match?.videoUrl, teams }));
    if (isMobile) {
      navigate(
        `${SPORTBOOK_ROUTES.EXTRAMARKET
        }?matchId=${match?.matchId
        }&sportId=${match?.sportId
        }&isLive=${match?.isLive
        }&providerMatchId=${match?.providerMatchId
        }&feedProvider=${match?.feedProvider}`,
        {
          state: {
            data: {
              ...match,
              isShowStreamDirect: true
            }
          }
        }
      );
    }
  };

  const calcColWithLength = useCallback((length) => {
    switch (length) {
      case 2:
        return { team: 9, score: 3 };
      case 3:
        return { team: 8, score: 4 };
      case 4:
        return { team: 7, score: 5 };
      default:
        return { team: 6, score: 6 };
    }
  }, []);
  const teamScoreCol = useMemo(
    () => calcColWithLength(match?.matchScoreResult?.length),
    [match?.matchScoreResult?.length]
  );


  return (
    <>
      <Grid className={`${classes.sportsLeagueName} ${isLive ? "" : ""} `}>
        {isLive ? (
          <Grid className={classes.sportsLeagueDate}>
            <Typography>
              <MatchTime matchCurrentTime={match?.matchTime} status={status} />
            </Typography>
          </Grid>
        ) : (
          <MatchCardTime isLive={isLive} matchTime={match?.matchDate} />
        )}
        <Grid className={classes.sportsLeagueRight}>
          {match.isLive && (
            <>
              {match?.videoUrl && (
                <Grid onClick={handleLinkClick} to="#">
                  <img
                    src="/images/sportsbook/yellow-video-icon.svg"
                    alt="Video"
                  />
                </Grid>
              )}

              <Link to="#">
                <img src="/images/sportsbook/live-yellow-icon.svg" alt="Live" />
              </Link>
            </>
          )}
        </Grid>
      </Grid>

      <Grid
        justifyContent="space-between"
        paddingLeft="0.625rem"
        container
        spacing={1}
        className={classes.teamName}
      >
        <Grid className={classes.teamLeft}>
          <Grid
            lg={isLive ? teamScoreCol?.team : 12}
            md={isLive ? teamScoreCol?.team : 12}
            sm={isLive ? teamScoreCol?.team : 12}
            xs={isLive ? teamScoreCol?.team : 12}
            marginLeft="0.5rem"
            item
            container
          >
            <Grid className={`${classes.allScoreWrap} ${classes.teamAlign}`}>
              <Grid className={classes.setScoreWrap} flexDirection="column">
                <Grid
                  className={`${classes.emptyteamScore} ${classes.scoreHeader}`}
                >
                  <Typography> &nbsp;</Typography>
                </Grid>
                <Grid
                  display="flex"
                  className={`${classes.emptyteamScore} ${classes.team}`}
                >
                  <TeamImg id={getProviderTeamId(teams, "home")} imageUrl={getTeamImage(teams, "home")} />

                  <Typography>
                    {getTeamName(teams, "home", language)}
                  </Typography>
                </Grid>

                <Grid
                  display="flex"
                  className={`${classes.emptyteamScore} ${classes.team}`}
                >
                  <TeamImg id={getProviderTeamId(teams, "away")} imageUrl={getTeamImage(teams, "away")} />
                  <Typography>
                    {getTeamName(teams, "away", language)}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          {isLive ? (
            <Grid
              lg={teamScoreCol?.score}
              sm={teamScoreCol?.score}
              xs={teamScoreCol?.score}
              item
              container
            >
              <Grid className={`${classes.allScoreWrap} ${classes.scoreAlign}`}>
                <Grid
                  className={`${classes.setScoreWrap} ${classes.scoreWidth}`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {resultsRemaining.map((score, index) => (
                    <Grid key={index} item>
                      <Grid
                        className={`${classes.emptyteamScore} ${classes.scoreHeader}`}
                      >
                        <Typography>
                          {getName(score?.type, language)}
                        </Typography>
                      </Grid>
                      <Grid className={classes.emptyteamScore}>
                        <Typography>
                          {score?.score?.split(":")?.[0]}
                        </Typography>
                      </Grid>
                      <Grid className={classes.emptyteamScore}>
                        <Typography>
                          {score?.score?.split(":")?.[1]}
                        </Typography>
                      </Grid>
                    </Grid>
                  ))}
                  {resultP?.length ? (
                    <Grid item>
                      <Grid
                        className={`${classes.emptyteamScore} ${classes.scoreHeader}`}
                      >
                        <Typography>P</Typography>
                      </Grid>
                      <Grid
                        className={`${classes.emptyteamScore} ${classes.presentScore}`}
                      >
                        <Typography>
                          {resultP?.[0]?.score?.split(":")?.[0]}
                        </Typography>
                      </Grid>
                      <Grid
                        className={`${classes.emptyteamScore} ${classes.presentScore}`}
                      >
                        <Typography>
                          {resultP?.[0]?.score?.split(":")?.[1]}
                        </Typography>
                      </Grid>
                    </Grid>
                  ) : null}
                  {resultFT?.length ? (
                    <Grid item>
                      <Grid
                        className={`${classes.emptyteamScore} ${classes.scoreHeader}`}
                      >
                        <Typography>&nbsp;</Typography>
                      </Grid>
                      <Grid className={classes.teamScore}>
                        <Typography>
                          {resultFT?.[0]?.score?.split(":")?.[0]}
                        </Typography>
                      </Grid>
                      <Grid className={classes.teamScore}>
                        <Typography>
                          {resultFT?.[0]?.score?.split(":")?.[1]}
                        </Typography>
                      </Grid>
                    </Grid>
                  ) : null}
                </Grid>
              </Grid>
            </Grid>
          ) : null}
        </Grid>
      </Grid>
    </>
  );
};

export default memo(MatchRowContent);
