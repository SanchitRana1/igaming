import React, {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState
  } from "react";
  
  import { Button, Grid, Typography } from "@mui/material";
  import LockIcon from "@mui/icons-material/Lock";
  import { useDispatch, useSelector } from "react-redux";
  
  import useStyles from "./MatchRows.style";
  import {
    compareInString,
    getBetData,
    isBetEqualToOutcome,
    isOutcomeValid,
    oddsConverter,
    outcomeTypeFormatter
  } from "../../utils/common/functions";
  import { usePrevious } from "../../utils/hooks/usePrevious.js";
  import {
    addBet,
    removeBet
  } from "../../../redux-saga/redux/betslip/index.js";
  
  const OutcomRow = ({
    market,
    outcome,
    homeTeamName,
    awayTeamName,
    xs,
    match,
    selectedSportId,
    homeTeamId,
    awayTeamId,
    matchCardMarket,
    typeAddOn
  }) => {
    const { language } = useSelector((state) => state.sportbook.languages);
    const btnRef = useRef();
    const dispatch = useDispatch();
    const classes = useStyles();
    const isBetExist = useCallback(
      (bets) => bets?.filter((bet) => (
        isBetEqualToOutcome(bet, outcome) &&
        compareInString(bet?.matchMarketId, market?.matchMarketId)
      ))?.length,
      [market?.matchMarketId, outcome?.providerOutcomeId]
    );
  
    const bets = useSelector(
      (state) => state.sportbook.betslip.bets,
      (prevVal, newVal) => {
        if (isBetExist(prevVal) === isBetExist(newVal)) return true;
        return false;
      }
    );
  
    const prevOdd = usePrevious(outcome?.odd);
    const [isIncreased, setIncreased] = useState("-1");
  
    const addBetHandler = useCallback(
      (providerOutcomeId, specialBetValue, variant, feedProvider) => {
        const betData = getBetData({
          providerOutcomeId,
          specialBetValue,
          variant,
          market,
          match,
          selectedSportId,
          homeTeamId,
          awayTeamId,
          feedProvider
        });
  
        dispatch(addBet(betData));
        const betslipRect = document
          .getElementById("betslipId")
          .getBoundingClientRect();
        const betslipX = betslipRect.left;
        const betslipY = betslipRect.top;
  
        const btnRect = btnRef?.current?.getBoundingClientRect();
        const btnX = btnRect.left + 50;
        const btnY = btnRect.top;
  
        const element = document.createElement("div");
        element.style.position = "fixed";
        element.style.top = `${btnY}px`;
        element.style.left = `${btnX}px`;
        element.style.width = "20px";
        element.style.height = "20px";
        element.style.borderRadius = "50%";
        element.style.zIndex = "2000";
  
        element.classList.add("moving-element");
        document.body.appendChild(element);
        setTimeout(() => {
          element.style.top = `${betslipY}px`;
          element.style.left = `${betslipX}px`;
        }, 100);
        setTimeout(() => {
          element.remove();
        }, 600);
      },
      [awayTeamId, dispatch, homeTeamId, market, match, selectedSportId]
    );
  
    const betExist = useMemo(() => isBetExist(bets), [bets, isBetExist]);
  
    useEffect(() => {
      if (prevOdd < outcome?.odd) setIncreased("1");
      if (prevOdd > outcome?.odd) setIncreased("0");
    }, [outcome?.odd, prevOdd]);
  
    const type = useMemo(() => {
      const typetext = outcomeTypeFormatter({
        outcome,
        homeTeamName,
        awayTeamName,
        providerMarketId: market?.market?.[0]?.providerMarketId,
        feedProvider: match?.feedProvider,
        language,
        subTypeId: market?.market?.[0]?.subTypeId
      });
      return typeAddOn ? typeAddOn + typetext : typetext;
    }, [
      awayTeamName,
      homeTeamName,
      language,
      market?.market,
      match?.feedProvider,
      outcome,
      typeAddOn
    ]);
  
    const { selectedBetDisplayType } = useSelector((state) => state?.sportbook?.betDisplayType)
    return (
      <Grid item xs={xs} className={classes.outcomeContainer}>
        <Button
          ref={btnRef}
          variant="contained"
          className={`${betExist
            ? classes.btnPrimaryActive
            : matchCardMarket
              ? classes.btnPrimaryMatchCardMarket
              : classes.btnPrimary
            } ${isIncreased === "0" &&
            outcome?.isSocketUpdated &&
            isOutcomeValid(outcome, match?.betStatus) &&
            classes.animationRed
            }  ${isIncreased === "1" &&
            outcome?.isSocketUpdated &&
            isOutcomeValid(outcome, match?.betStatus) &&
            classes.animationGreen
            } `}
          onClick={(e) => {
            e.stopPropagation();
            if (isOutcomeValid(outcome, match?.betStatus)) {
              if (betExist) {
                dispatch(
                  removeBet({
                    outcome,
                    matchMarketId: market?.matchMarketId
                  })
                );
              } else {
                addBetHandler(
                  outcome?.providerOutcomeId,
                  outcome?.specialBetValue,
                  outcome?.variant,
                  outcome?.feedProvider
                );
              }
            }
          }}
        >
          {!isOutcomeValid(outcome, match?.betStatus) ? (
            <>
              <LockIcon className={classes.lockIcon} />
              <img
                src="/images/sportsbook/gradient.webp"
                className={classes.gradientImg}
                alt="Gradient"
              />
            </>
          ) : (
            <>
              <Typography className={classes.extraMarketOddsLeft} noWrap>
                {type}
              </Typography>
              <img
                src="/images/sportsbook/gradient.webp"
                className={classes.gradientImg}
                alt="Gradient"
              />
              <span>{oddsConverter(outcome?.odd, selectedBetDisplayType) || "-"}</span>
            </>
          )}
        </Button>
      </Grid>
    );
  }
  
  export default React.memo(OutcomRow);
  