import React, { useEffect, useMemo, useRef } from "react";

import { useDispatch, useSelector } from "react-redux";
import { Button, Grid, Typography } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

import useStyle from "../SportsBookHome.styles";
import {
  compareInString,
  getProviderTeamId,
  isBetEqualToOutcome,
  outcomeTypeFormatter
} from "../../../utils/common/functions";
import { removeSponsoredBet } from "../../../../redux-saga/redux/betslipSponsord/index";
import TeamImg from "../../../components/TeamImg";
import {
  COMPETITOR1,
  COMPETITOR2,
  TeamCommonImgUrl,
  sponserTeamHoverUrl
} from "../../../utils/common/constants";

const SponsoredOutcome = ({
  eventsData,
  outcome,
  handleBet,
  index,
  xs,
  isOutcomeValid,
  homeTeamName,
  awayTeamName,
  market,
  awayTeamId,
  homeTeamId,
  teamHomeImage,
  teamAwayImage
}) => {
  const { language } = useSelector((state) => state.sportbook.languages);
  const classes = useStyle();
  const dispatch = useDispatch();
  const imageRef = useRef(null);
  const isBetExist = (bets) => bets?.filter((bet) => (
    isBetEqualToOutcome(bet, outcome) &&
    compareInString(bet?.matchMarketId, market?.matchMarketId)
  ))?.length;
  const betsDetails = useSelector(
    (state) => state.sportbook.betslipSponsored.betsDetails
  );
  const bets = useSelector(
    (state) => state.sportbook.betslipSponsored.betsDetails,
    (prevVal, newVal) => {
      if (isBetExist(prevVal) === isBetExist(newVal)) return true;
      return false;
    }
  );

  const betExist = useMemo(() => isBetExist(bets), [bets]);

  useEffect(() => {
    if (imageRef?.current?.currentSrc.includes("trophy.svg")) {
      betExist
        ? (imageRef.current.src = sponserTeamHoverUrl)
        : (imageRef.current.src = TeamCommonImgUrl);
    }
  }, [betExist]);

  return (
    <Grid item xs={xs[index]}>
      <Grid className={classes.livematchDetailsWrap}>
        <Button
          variant="contained"
          className={`${betExist
              ? classes.btnPrimaryActiveSponsor
              : classes.btnPrimarySponsor
            } `}
          onClick={(e) => {
            e.stopPropagation();
            if (isOutcomeValid(outcome, eventsData?.betStatus)) {
              if (
                betsDetails.length &&
                compareInString(
                  bets[0]?.matchMarketId,
                  market?.matchMarketId
                ) &&
                isBetEqualToOutcome(bets[0], outcome)
              ) {
                dispatch(
                  removeSponsoredBet({
                    outcome: bets[0],
                    matchMarketId: bets[0]?.matchMarketId
                  })
                );
              } else {
                if (betsDetails.length) {
                  dispatch(
                    removeSponsoredBet({
                      outcome: bets[0],
                      matchMarketId: bets[0]?.matchMarketId
                    })
                  );
                }
                handleBet(eventsData, outcome, homeTeamId, awayTeamId);
              }
            }
          }}
        >
          <Grid className={classes.livematchDetailsCard}>
            {(outcome?.type !== "draw" && outcome?.type !== "x") && (
              <Grid className={classes.imgContainer}>
                {betExist ? (
                  <TeamImg
                    betExist={betExist}
                    id={
                      compareInString(outcome?.type, "1") ||
                        outcome?.type === COMPETITOR1
                        ? getProviderTeamId(eventsData?.teams, "home")
                        : compareInString(outcome?.type, "2") ||
                          outcome?.type === COMPETITOR2
                          ? getProviderTeamId(eventsData?.teams, "away")
                          : null
                    }
                    imageRef={imageRef}
                    imageUrl={compareInString(outcome?.type, "1") ||
                      outcome?.type === COMPETITOR1
                      ? teamHomeImage
                      : compareInString(outcome?.type, "2") ||
                        outcome?.type === COMPETITOR2
                        ? teamAwayImage
                        : null}
                  />
                ) : (
                  <TeamImg
                    id={
                      compareInString(outcome?.type, "1") ||
                        outcome?.type === COMPETITOR1
                        ? getProviderTeamId(eventsData?.teams, "home")
                        : compareInString(outcome?.type, "2") ||
                          outcome?.type === COMPETITOR2
                          ? getProviderTeamId(eventsData?.teams, "away")
                          : null
                    }
                    imageRef={imageRef}
                    imageUrl={compareInString(outcome?.type, "1") ||
                      outcome?.type === COMPETITOR1
                      ? teamHomeImage
                      : compareInString(outcome?.type, "2") ||
                        outcome?.type === COMPETITOR2
                        ? teamAwayImage
                        : null}
                  />
                )}
              </Grid>
            )}
            <Typography
              className={
                outcome?.type === "draw" || outcome?.type === "x"
                  ? "drawText"
                  : null
              }
            >
              {outcome?.type === "draw" || outcome?.type === "x"
                ? "VS"
                : outcomeTypeFormatter({
                  outcome,
                  homeTeamName,
                  awayTeamName,
                  providerMarketId: market?.market?.[0]?.providerMarketId,
                  feedProvider: eventsData.feedProvider,
                  language,
                  subTypeId: market?.market?.[0]?.subTypeId
                })}
            </Typography>
            <Typography variant="h6" gutterBottom>
              {!isOutcomeValid(outcome, eventsData?.betStatus) ? (
                <LockIcon className={classes.lockIcon} />
              ) : (
                outcome?.odd
              )}
            </Typography>
          </Grid>
        </Button>
      </Grid>
    </Grid>
  );
};

export default SponsoredOutcome;
