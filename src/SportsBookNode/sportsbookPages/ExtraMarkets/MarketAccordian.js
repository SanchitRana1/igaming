import React, { useMemo, useState } from "react";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Grid,
  Typography
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { isMobile } from "react-device-detect";
import { useTranslation } from "react-i18next";

import Outcome from "../../components/MatchCard/Outcome";
import {
  compareInString,
  getMarketColumn,
  getMarketName,
  getMarketsByOrder,
  getTeamId,
  outcomeTypeFormatter
} from "../../utils/common/functions";
import useStyles from "./ExtraMarkets.styles";
import {
  rangeBasedmarkets,
  selectionBasedMarketIds
} from "../../utils/common/constants";
import SelectionBasedMarket from "../../components/SelectionBasedMarket";
import config from "../../../config/app.config";
import RangeBasedMarkets from "../../components/RangeBasedMarkets";
import { setMarketDiscription } from "../../../redux-saga/redux/extraMarkets/index";

function marketChecker(marketIds, market) {
  return marketIds?.[market?.isLive ? "LIVE" : "PRE"]?.includes(
    `${market?.market?.[0]?.providerMarketId  }_${  market?.market?.[0]?.subTypeId}`
  );
}
const MarketAccordian = ({
  matchMarketId,
  matchData,
  homeTeamName,
  awayTeamName
}) => {
  const matchMarket = useSelector(
    (state) => state?.sportbook?.extraMarkets?.matchMarkets?.[matchMarketId]
  );


  const marketDiscriptionId = useSelector(
    (state) => state?.sportbook?.extraMarkets?.marketDiscriptionId
  );

  const dispatch = useDispatch()


  const market = useMemo(
    () =>
      getMarketsByOrder(
        {
          matchMarkets: [matchMarket]
        },
        true
      )?.[0],
    [matchMarket]
  );
  const classes = useStyles();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const isSelectMarket = useMemo(
    () => marketChecker(selectionBasedMarketIds, market),
    [market]
  );
  const isRangeBasedMarkets = useMemo(
    () => marketChecker(rangeBasedmarkets, market),
    [market]
  );

  const { language } = useSelector((state) => state.sportbook.languages);
  const { t } = useTranslation();


  const extendOutcomeType = useMemo(() => market?.outcomes?.find((outcome) => {
      const pattern = /\b(?:[ou]|over|under|Over|Under)\b/;
      if (pattern.test(outcome.type)) {
        return null;
      }
      return outcomeTypeFormatter({
        outcome,
        homeTeamName,
        awayTeamName,
        providerMarketId: market?.market?.[0]?.providerMarketId,
        feedProvider: matchData?.feedProvider,
        language,
        subTypeId: market?.market?.[0]?.subTypeId
      })?.length > 11;
    }), [market?.outcomes]);



  if (!market || !market?.outcomes || !market?.outcomes?.length) return null;
  const variants = new Set();
  const isVariantExist = market?.outcomes?.[0]?.variant?.trim();
  if (isVariantExist) {
    market?.outcomes?.forEach((outcome) => {
      variants?.add(outcome?.variant);
    });
  }
  const variantArr = Array.from(variants)?.sort((variantA, variantB) => {
    const variantMatcha = variantA?.match(/[\d]+/g);
    const variantMatchb = variantB?.match(/[\d]+/g);
    return variantMatcha?.[0] - variantMatchb?.[0];
  });
  const parsedVariants = variantArr?.map((variant) => {
    const variantMatch = variant?.match(/[+-\d]+.*/g);
    return variantMatch?.[0];
  });

  const outcomesWithVariant = market?.outcomes?.filter((outcome) => outcome?.variant === variantArr?.[selectedVariantIndex]);
  const outcomes = isVariantExist ? outcomesWithVariant : market?.outcomes;
  const column = getMarketColumn({ ...market, outcomes });
  const homeTeamId = getTeamId(matchData?.teams, "home");
  const awayTeamId = getTeamId(matchData?.teams, "away");
  const variantHandler = (variantIndex) => (e) => {
    e.stopPropagation();
    setSelectedVariantIndex(variantIndex);
  };

  const handleCopyToClipboard = async (text) => {
    try {
      const { state } = await navigator.permissions.query({
        name: "clipboard-write"
      });

      if (state === "granted" || state === "prompt") {
        await navigator.clipboard.writeText(text);
        toast.success(t("MARKET.COPY_MARKET_ID"));
      } else {
        toast.error(t("MARKET.PERMISSION_NOT_GRANTED"));
      }
    } catch (err) {
      toast.error(t("MARKET.FAILED_COPY_MARKET_ID"));
    }
  };



  const handleClick = (event, marketId) => {
    dispatch(setMarketDiscription({ marketId }))
    event.stopPropagation()
  }

  const marketDiscription = matchMarket?.market?.[0]?.marketDescription?.[language || "en"] || matchMarket?.market?.[0]?.marketDescription?.en


  return (
    <Accordion defaultExpanded key={market?.matchMarketId}>
      <Grid container justifyContent="space-between">
        <AccordionSummary
          expandIcon={<ArrowDropDownIcon />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          <Grid className={classes.sportsAccordianHeading}>
            <Typography>
              {getMarketName(
                homeTeamName,
                awayTeamName,
                {
                  ...market,
                  outcomes
                },
                language,
                matchData?.feedProvider
              ) || ""}
            </Typography>


            {/* --------------------------------------I button modal start------------------------------------------------------ */}
            {marketDiscription && <Button
              className={classes.iButton}
              type="button"
              onClick={(e) => {
                handleClick(e, market?.matchMarketId);
              }}>
              <img src="/images/sportsbook/ibutton.svg" alt="" />
            </Button>
            }
            {compareInString(market?.matchMarketId, marketDiscriptionId) &&
              <Grid className={classes.Modalwrapper} onClick={(e) => e.stopPropagation()}>
                <Grid className={classes.contentWrapper}>
                  <Grid className={classes.popupHeader}>
                    <Typography className={classes.popupIButton} >
                      <img src="/images/sportsbook/ibutton.svg" alt="" />   <span>{t("MARKET.Details")}</span>
                    </Typography  >
                    <Button onClick={() => dispatch(setMarketDiscription({ marketId: null }))}>X</Button>
                  </Grid>
                  <Grid className={classes.descriptionCentent}>
                    <Typography>
                      {marketDiscription}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>}
            {/* ------------------------------------------------------I button modal ends----------------------------------------------------------  */}

          </Grid>
        </AccordionSummary>
        {config.showCopyMarketId === "1" && (
          <Button
            className={classes.copyMarketId}
            onClick={() =>
              handleCopyToClipboard(market?.market?.[0]?.providerMarketId)
            }
          >
            <ContentCopyIcon />{" "}
          </Button>
        )}
      </Grid>

      <AccordionDetails className={classes.liveOddsAccordian}>
        {parsedVariants?.length > 1 && (
          <Grid className={classes?.variantContainer}>
            {parsedVariants?.length > 1 &&
              parsedVariants?.map((variant, i) => (
                  <Button
                    className={`${classes?.btnPrimary} ${i === selectedVariantIndex ? " active" : ""}`}
                    onClick={variantHandler(i)}
                    key={variant}
                  >
                    {variant}
                  </Button>
                ))}
          </Grid>
        )}
        {isSelectMarket && (
          <SelectionBasedMarket
            isSelectMarket={isSelectMarket}
            market={market}
            match={matchData}
            homeTeamName={homeTeamName}
            awayTeamName={awayTeamName}
            homeTeamId={homeTeamId}
            awayTeamId={awayTeamId}
            selectedSportId={matchData?.sportId}
          />
        )}
        {isRangeBasedMarkets && (
          <RangeBasedMarkets
            isRangeBasedMarkets={isRangeBasedMarkets}
            market={market}
            match={matchData}
            homeTeamName={homeTeamName}
            awayTeamName={awayTeamName}
            homeTeamId={homeTeamId}
            awayTeamId={awayTeamId}
            selectedSportId={matchData?.sportId}
            teams={matchData?.teams}
          />
        )}
        {!isSelectMarket && !isRangeBasedMarkets && (
          <Grid className={classes.liveOddsMarketListing} container>
            {outcomes?.map((outcome, outcomeIndex) => (
                <Outcome
                  key={`${`${outcome?.providerOutcomeId 
                    }${ 
                    outcome?.specialBetValue 
                    }${ 
                    outcome?.variant 
                    }${ 
                    outcome?.feedProvider}`
                    }${outcomeIndex}`}
                  outcome={outcome}
                  homeTeamName={homeTeamName}
                  awayTeamName={awayTeamName}
                  xs={isMobile && compareInString(extendOutcomeType?.matchMarketId, outcome?.matchMarketId) ? 12 : column}
                  market={market}
                  betStatus={matchData?.betStatus}
                  homeTeamId={homeTeamId}
                  awayTeamId={awayTeamId}
                  selectedSportId={matchData?.sportId}
                  match={matchData}
                />
              ))}
          </Grid>
        )}
      </AccordionDetails>
    </Accordion>
  );
}

export default MarketAccordian;
