import React, { useRef, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Box, Grid, Grow, TextField, Typography } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";

import useStyles from "../Betslip.styles";
import {
  compareInString,
  getMarketName,
  getName,
  getProviderTeamId,
  getTeamImage,
  getTeamName,
  isOutcomeValid,
  oddsConverter,
  outcomeTypeFormatter
  , processImageURL
} from "../../../../../utils/common/functions";
import MatchCardTime from "../../../../../components/MatchCardTime/MatchCardTime";
import { updateMultiSingleStake } from "../../../../../../redux-saga/redux/betslip/index";
import { DefaultImage } from "../../../../../utils/common/constants";
import { PREVENT_SYMBOLS } from "../../../../../../utils/constant";
import TeamImg from "../../../../../components/TeamImg";

const BetSlipCard = ({
  betTypeSingle,
  betDetails,
  index,
  handleRemoveBet,
  len
}) => {
  const myElementRef = useRef(null);
  const dispatch = useDispatch();
  const classes = useStyles();
  const { t } = useTranslation();
  const { language } = useSelector((state) => state.sportbook.languages);
  const { sports } = useSelector((state) => state.sportbook.filters);
  const localErrorMsg = useSelector(
    (state) => state.sportbook.betslip.localErrorMsg
  );
  const betlimit = useSelector((state) => state.sportbook.betslip.betlimit);
  const [inputError , setInputError] = useState(null)

  const parsedStake =
    betDetails?.stake || betDetails?.stake === 0
      ? parseFloat(betDetails?.stake)
      : "";
  const passibleWin = (
    parseFloat(betDetails.odds) * (parsedStake || 0.0)
  ).toFixed(2);
  const isMinBetAmountError = !!(
    localErrorMsg &&
    betTypeSingle &&
    len > 1 &&
    parsedStake &&
    (parsedStake || 0) < betlimit?.minBetAmount
  );
  const isMaxBetAmountError = !!(
    localErrorMsg &&
    betTypeSingle &&
    len > 1 &&
    (parsedStake || 0) > betlimit?.maxBetAmount
  );

  const isMaxWinError = !!(
    localErrorMsg &&
    betTypeSingle &&
    len > 1 &&
    passibleWin > betlimit?.maxWinAmount
  );

  const isStakeError = !!(
    localErrorMsg &&
    betTypeSingle &&
    len > 1 &&
    (parsedStake || 0) <= 0
  );
  const homeTeamName = getTeamName(betDetails?.teams, "home", language);
  const awayTeamName = getTeamName(betDetails?.teams, "away", language);

  const handleBetAmountFieldKeyDown = (e) => {
    if (PREVENT_SYMBOLS.includes(e.key)) {
      e.preventDefault();
    }
  };

  const sportImage = sports?.filter((sportsData) => compareInString(sportsData?.sportId, betDetails?.sportId));

  const isCompetitor1 =
    compareInString(betDetails?.outcomeType?.type, "{$competitor1}") ||
    compareInString(betDetails?.outcomeType?.type, "1");

  const isCompetitor2 =
    compareInString(betDetails?.outcomeType?.type, "{$competitor2}") ||
    compareInString(betDetails?.outcomeType?.type, "2");

  const { selectedBetDisplayType } = useSelector((state) => state?.sportbook?.betDisplayType)

  const formattedAmount = new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(passibleWin);



  const formattedLimiAmount = (amount) =>new Intl.NumberFormat('en-CA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)





  return (
    <Grow in>
      <Grid className={classes.betslipCard}>
        <Grid className={classes.betslipClose}>
          <Box
            style={{ cursor: "pointer" }}
            onClick={() =>
              handleRemoveBet({
                matchMarketId: betDetails?.matchMarketId,
                outcome: {
                  providerOutcomeId: betDetails?.providerOutcomeId,
                  specialBetValue: betDetails?.specialBetValue,
                  variant: betDetails?.variant,
                  feedProvider: betDetails?.feedProvider
                }
              })
            }
          >
            <img src="/images/sportsbook/betslip-cross.svg" alt="Betslip" />
          </Box>
        </Grid>
        <Grid className={classes.betslipCardRight}>
          <Grid className={classes.betslipMatch}>
            {isCompetitor1 && (
              <TeamImg
                className={classes.sportImages}
                id={getProviderTeamId(betDetails?.teams, "home")}
                imageUrl={getTeamImage(betDetails?.teams, "home")}
              />
            )}
            {isCompetitor2 && (
              <TeamImg
                className={classes.sportImages}
                id={getProviderTeamId(betDetails?.teams, "away")}
                imageUrl={getTeamImage(betDetails?.teams, "away")}
              />
            )}

            {!(isCompetitor1 || isCompetitor2) && (
              <img
                className={classes.sportImages}
                src={
                  (sportImage?.[0]?.imageUrl &&
                    processImageURL(sportImage?.[0]?.imageUrl)) ||
                  DefaultImage
                }
                alt="sports"
                onError={() => {
                  if (myElementRef?.current) {
                    myElementRef.current.src = DefaultImage;
                  }
                }}
                ref={myElementRef}
              />
            )}
            <Grid className={classes.betslipTeams}>
              <Typography style={{ color: '#FFF' }} variant="h6">
                {outcomeTypeFormatter({
                  outcome: betDetails?.outcomeType,
                  homeTeamName,
                  awayTeamName,
                  providerMarketId: betDetails?.providerMarketId,
                  feedProvider: betDetails?.feedProvider,
                  language: 'en',
                  subTypeId: betDetails?.subTypeId
                })}
              </Typography>
              <Typography style={{ color: '#FFF' }} variant="h6">
                {!isOutcomeValid(
                  betDetails?.outcomeType,
                  betDetails?.betStatus
                ) ? (
                  <LockIcon />
                ) : (
                  oddsConverter(betDetails?.odds, selectedBetDisplayType)
                )}
              </Typography>
            </Grid>
          </Grid>
          <Grid className={classes.betslipScore}>
            <Typography variant="h6">
              <MatchCardTime matchTime={betDetails?.matchDate} />
            </Typography>
            <img
              src="/images/sportsbook/match-right-arrow.svg"
              className={classes.betslipArrow}
              alt="arrow"
            />
            <Typography>{getName(betDetails?.tournament, language)}</Typography>
          </Grid>
          <Grid container spacing={1} className={classes.betslipMarket}>
            <Grid item>
              <Typography className={classes.betslipMarketTeam}>
                {homeTeamName}
              </Typography>
            </Grid>
            <Grid item>
              <Typography>vs</Typography>
            </Grid>
            <Grid item>
              {" "}
              <Typography className={classes.betslipMarketTeam}>
                {awayTeamName}
              </Typography>
            </Grid>
          </Grid>
          <Grid item className={classes.betslipMarket}>
            <span>
              {getMarketName(
                homeTeamName,
                awayTeamName,
                {
                  ...betDetails?.market,
                  outcomes: [
                    {
                      ...betDetails?.outcomeType
                    }
                  ]
                },
                language,
                betDetails?.feedProvider
              )}
            </span>
          </Grid>
          {betTypeSingle && (
            <Grid className={classes.betslipBottomInput}>
              <Typography
                onClick={() =>
                  dispatch(
                    updateMultiSingleStake({
                      index,
                      stake: (parsedStake || 0.0) + 1
                    })
                  )
                }
              >
                <img
                  src="/images/sportsbook/betslip-up-arrow.svg"
                  alt="Arrow"
                />
              </Typography>
              <Typography
                onClick={() =>
                  dispatch(
                    updateMultiSingleStake({
                      index,
                      stake: parsedStake <= 0 ? 0 : parsedStake - 1
                    })
                  )
                }
              >
                <img
                  src="/images/sportsbook/betslip-down-arrow.svg"
                  alt="Arrow"
                />
              </Typography>
              <TextField
                id="outlined-basic"
                type="number"
                onKeyDown={handleBetAmountFieldKeyDown}
                tabIndex="0"
                value={betDetails?.stake}
                onChange={(event) => {
                  if (event.target.value.split(".")[1]?.length > 2) {


                  } else if(event.target.value.length > 8){
                  setInputError("Input cannot exceed 8 digits")
                }
                else{
                  setInputError(null)
                    dispatch(
                      updateMultiSingleStake({
                        index,
                        stake:
                          event.target.value < 0 || event.target.value == null
                            ? 0
                            : event.target.value
                      })
                    )}
                }}
                variant="outlined"
              />
            </Grid>
          )}
          <Grid className={classes.betslipMarketScore}>
            {betTypeSingle && (
              <>
                <Typography className={classes.possibleWin}>
                  {t("SB_RIGHT_SIDEBAR.POTENTIAL WIN")}
                </Typography>
                <Typography>
                  <span>CA$ {formattedAmount}</span>
                </Typography>
              </>
            )}
          </Grid>


          {!!inputError && (
            <Typography className={classes.error}>
             {inputError}
            </Typography>
          )}
          {isMaxWinError && (
            <Typography className={classes.error}>
              {t("SB_RIGHT_SIDEBAR.MAXIMUM_WIN_AMOUNT_LIMIT_EXCEED") +
               formattedLimiAmount( betlimit?.maxWinAmount)}
            </Typography>
          )}

          {isMaxBetAmountError && (
            <Typography className={classes.error}>
              {t("SB_RIGHT_SIDEBAR.MAXIMUM_BET_AMOUNT_LIMIT_EXCEED") +
               formattedLimiAmount(betlimit?.maxBetAmount)}
            </Typography>
          )}
          {isMinBetAmountError && (
            <Typography className={classes.error}>
              {t("SB_RIGHT_SIDEBAR.MIN_BET_AMOUNT_SHOULD_BE") +
             formattedLimiAmount(betlimit?.minBetAmount)}
            </Typography>
          )}
          {isStakeError && (
            <Typography className={classes.error}>
              {t("SB_RIGHT_SIDEBAR.SINGLEBET_LIMIT_ERROR")}
            </Typography>
          )}
        </Grid>
      </Grid>
    </Grow>
  );
}

export default React.memo(BetSlipCard);
