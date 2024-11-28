import React, { useCallback, useMemo, useState } from "react";

import { Grid, MenuItem, Select } from "@mui/material";
import { useSelector } from "react-redux";

import useStyles from "./selectionBasedMarket.style.js";
import Outcome from "../MatchCard/Outcome";
import { outcomeTypeFormatter } from "../../utils/common/functions.js";
import {
  getFilterOutcomeData,
  getOutcomeData
} from "../../utils/common/functions/market.functions.js";

const SelectionBasedMarket = ({
  market,
  match,
  homeTeamName,
  awayTeamName,
  homeTeamId,
  awayTeamId,
  selectedSportId
}) => {
  const { selectionData, remainingOutcomes } = useMemo(
    () => getOutcomeData(market),
    [market]
  );

  const initializeSelect = useMemo(
    () => selectionData.map((arr) => arr?.[0]),
    [selectionData]
  );
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);
  const [combinedOddsText, setCombinedOddsText] = useState(initializeSelect);
  const handleSelectChange = useCallback(
    (i, outcome) => (event) => {
      setCombinedOddsText((arr) => {
        const copyArr = [...arr];
        copyArr[i] = outcome;
        return copyArr;
      });
    },
    []
  );

  const combineOddObj = useMemo(() => {
    const combineOddObj = {};
    combinedOddsText?.forEach((oddObj) => {
      combineOddObj.type = combineOddObj?.type
        ? combineOddObj?.type + oddObj?.type
        : oddObj?.type;
      combineOddObj.specialBetValue = oddObj?.specialBetValue;
    });
    return combineOddObj;
  }, [combinedOddsText]);

  const outcome = useMemo(
    () => getFilterOutcomeData(market, combineOddObj),
    [combineOddObj, market]
  );

  return (
    <Grid container className={classes?.selectionBasedMarketContainer}>
      {selectionData?.map((partOfoutcomes, i) => (
          <Grid key={i} item xs={4} className={classes.selectGrid}>
            <Select
              id="demo-simple-select"
              value={
                JSON.stringify(combinedOddsText?.[i]) ||
                JSON.stringify(partOfoutcomes?.[0])
              }
              disabled={!partOfoutcomes?.length}
              className={classes.select}
            >
              {partOfoutcomes.map((outcome) => (
                  <MenuItem
                    value={JSON.stringify(outcome)}
                    key={outcome?.type + outcome?.specialBetValue}
                    onClick={handleSelectChange(i, outcome)}
                  >
                    {outcomeTypeFormatter({
                      outcome: { ...outcome, isLive: market?.isLive },
                      homeTeamName,
                      awayTeamName,
                      providerMarketId: market?.market?.[0]?.providerMarketId,
                      feedProvider: match?.feedProvider,
                      language,
                      subTypeId: market?.market?.[0]?.subTypeId
                    })}
                  </MenuItem>
                ))}
            </Select>
          </Grid>
        ))}

      <Outcome
        outcome={outcome}
        homeTeamName={homeTeamName}
        awayTeamName={awayTeamName}
        xs="4"
        market={market}
        betStatus={match?.betStatus || match?.betStatus}
        homeTeamId={homeTeamId}
        awayTeamId={awayTeamId}
        selectedSportId={selectedSportId}
        match={match}
      />
      {remainingOutcomes.map((outcome, i) => (
        <Outcome
          key={`${
            `${outcome?.providerOutcomeId 
            }${ 
            outcome?.specialBetValue 
            }${ 
            outcome?.variant 
            }${ 
            outcome?.feedProvider}`
          }${i}`}
          outcome={outcome}
          homeTeamName={homeTeamName}
          awayTeamName={awayTeamName}
          xs="4"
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

export default SelectionBasedMarket;
