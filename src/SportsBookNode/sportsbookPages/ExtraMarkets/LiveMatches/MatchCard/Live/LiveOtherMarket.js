import React, { memo } from "react";

import { useSelector } from "react-redux";
import {
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import useStyles from "../../../ExtraMarkets.styles.js";
import LockedOutcomes from "../LockedOutcomes";
import {
  getMarketColumn,
  getMarketName,
  getMarketsByOrder,
  getTeamId,
  getTeamName
} from "../../../../../utils/common/functions.js";
import Outcome from "../../../../../components/MatchCard/Outcome.js";

const OtherMarket = ({
  participantOne = "",
  participantTwo = "",
  Match,
  participantScore
}) => {
  const classes = useStyles();
  const { language } = useSelector((state) => state.sportbook.languages);
  const homeTeamName = getTeamName(Match?.teams, "home", language);
  const awayTeamName = getTeamName(Match?.teams, "away", language);
  const homeTeamId = getTeamId(Match?.teams, "home");
  const awayTeamId = getTeamId(Match?.teams, "away");
  const marketWithOrderedOdds = getMarketsByOrder(Match, true);
  return (
    <Grid
        className={classes.liveExtraMarketWrap}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <Accordion className={classes.liveMtchAccordian}>
          <AccordionSummary
            expandIcon={<ArrowDropDownIcon />}
            aria-controls="panel1a-content"
            id="panel1a-header"
           />
          <AccordionDetails>
            {marketWithOrderedOdds?.length ? (
              marketWithOrderedOdds?.map((market, marketIndex) => (
                  <Grid key={marketIndex} className={classes.liveOddsWrap}>
                    <span>
                      {getMarketName(
                        homeTeamName,
                        awayTeamName,
                        market,
                        language,
                        Match?.feedProvider
                      ) || ""}
                    </span>
                    <Grid className={classes.liveOddsListing} container>
                      {market?.outcomes &&
                        market?.outcomes?.length &&
                        market?.outcomes?.map((outcome, i) => {
                          if (
                            !market ||
                            !market?.outcomes ||
                            !market?.outcomes?.length
                          )
                            return null;
                          const column = getMarketColumn(market);
                          return (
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
                              xs={column}
                              market={market}
                              betStatus={Match?.betStatus}
                              homeTeamId={homeTeamId}
                              awayTeamId={awayTeamId}
                              match={Match}
                              selectedSportId
                            />
                          );
                        })}
                    </Grid>
                  </Grid>
                ))
            ) : (
              <LockedOutcomes />
            )}
          </AccordionDetails>
        </Accordion>
      </Grid>
  );
};

export default memo(OtherMarket);
