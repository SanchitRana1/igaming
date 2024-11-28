import React, { useCallback, useMemo, useState } from "react";

import { Button, Grid, Typography } from "@mui/material";

import {
  getMarketRegex,
  getOutcomeData
} from "../../utils/common/functions/market.functions.js";
import useStyles from "./RangeBasedMarkets.style.js";
import Outcome from "../MatchCard/Outcome.js";
import TeamImg from "../TeamImg/index.js";
import {
  getProviderTeamId,
  getTeamImage
} from "../../utils/common/functions.js";

function getFilterOutcomeData(market, combineOddObj) {
  const fiteredOutcome = market?.outcomes?.filter((outcome) => {
    let splitedOutcome = outcome?.type?.split(getMarketRegex(market));
    splitedOutcome = splitedOutcome?.map((part) => part.trim());
    if (splitedOutcome?.join("") === combineOddObj) return true;
    return false;
  });
  if (fiteredOutcome?.length) return fiteredOutcome?.[0];
}

function TeamWithCounter({
  partOfoutcomes,
  handleChange,
  selectionDataIndex,
  teams,
  homeTeamName,
  awayTeamName
}) {
  const classes = useStyles();
  const [index, setIndex] = useState(0);
  const handleIndex = (updatedIndex) => () => {
    if (updatedIndex >= 0 && updatedIndex < partOfoutcomes.length) {
      setIndex(updatedIndex);
      handleChange(selectionDataIndex)(partOfoutcomes[updatedIndex]?.value);
    }
  };
  function getTeamName(i) {
    if (i === 0) return homeTeamName;
    if (i === 1) return awayTeamName;
  }
  const teamName = useMemo(() => getTeamName(selectionDataIndex), []);
  return (
    <Grid className={classes?.btnContainer}>
      <Grid className={classes?.team}>
        <TeamImg
          id={getProviderTeamId(
            teams,
            selectionDataIndex === 0 ? "home" : "away"
          )}
          imageUrl={getTeamImage(
            teams,
            selectionDataIndex === 0 ? "home" : "away"
          )}
        />
        <Typography>{teamName}</Typography>
      </Grid>
      <Grid className={classes.btnCounter}>
        <Button onClick={handleIndex(index - 1)}>-</Button>
        {partOfoutcomes?.[index]?.value}{" "}
        <Button onClick={handleIndex(index + 1)}>+</Button>
      </Grid>
    </Grid>
  );
}
function RangeBasedMarkets({
  market,
  match,
  homeTeamName,
  awayTeamName,
  homeTeamId,
  awayTeamId,
  selectedSportId,
  teams
}) {
  const classes = useStyles();
  const { selectionData, remainingOutcomes } = useMemo(
    () => getOutcomeData(market),
    [market]
  );

  const initializeSelect = useMemo(
    () => selectionData.map((arr) => parseFloat(arr?.[0]?.type)),
    [selectionData]
  );

  const [combinedOddsText, setCombinedOddsText] = useState(initializeSelect);
  const handleChange = useCallback(
    (i) => (outcome) => {
      setCombinedOddsText((arr) => {
        const copyArr = [...arr];
        copyArr[i] = outcome;
        return copyArr;
      });
    },
    []
  );

  let combineOddObj = useMemo(() => {
    let combineOddObj = "";
    combinedOddsText?.forEach((oddObj) => {
      combineOddObj = combineOddObj ? combineOddObj + "" + oddObj : oddObj;
    });
    return combineOddObj;
  }, [combinedOddsText]);

  const outcome = useMemo(
    () => getFilterOutcomeData(market, combineOddObj),
    [combineOddObj, market]
  );

  return (
    <Grid container className={classes?.rangeBasedMarketContainer}>
      {selectionData?.map((partOfoutcomes, i) => {
        const firstElement = partOfoutcomes?.[0];
        return (
          <Grid
            key={firstElement?.value + "" + i}
            xs={12}
            md={6}
            className={classes.gridContainer}
          >
            <TeamWithCounter
              partOfoutcomes={partOfoutcomes}
              handleChange={handleChange}
              selectionDataIndex={i}
              teams={teams}
              homeTeamName={homeTeamName}
              awayTeamName={awayTeamName}
            />
          </Grid>
        );
      })}
      <Outcome
        outcome={outcome}
        homeTeamName={homeTeamName}
        awayTeamName={awayTeamName}
        xs={"12"}
        market={market}
        betStatus={match?.betStatus || match?.betStatus}
        homeTeamId={homeTeamId}
        awayTeamId={awayTeamId}
        selectedSportId={selectedSportId}
        match={match}
        typeAddOn={"Total "}
      />
      {remainingOutcomes.map((outcome, i) => (
        <Outcome
          key={`${
            outcome?.providerOutcomeId +
            "" +
            outcome?.specialBetValue +
            "" +
            outcome?.variant +
            "" +
            outcome?.feedProvider
          }${i}`}
          outcome={outcome}
          homeTeamName={homeTeamName}
          awayTeamName={awayTeamName}
          xs={"4"}
          market={market}
          betStatus={match?.betStatus || match?.betStatus}
          homeTeamId={homeTeamId}
          awayTeamId={awayTeamId}
          selectedSportId={selectedSportId}
          match={match}
        />
      ))}
    </Grid>
  );
}
export default RangeBasedMarkets;
