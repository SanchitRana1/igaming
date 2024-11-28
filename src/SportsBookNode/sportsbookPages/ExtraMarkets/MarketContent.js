import React, { useCallback, useEffect, useMemo, useState } from "react";

import { Grid, Skeleton ,CircularProgress} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { createSelector } from "@reduxjs/toolkit";
import { isMobile } from "react-device-detect";

import useStyles from "./ExtraMarkets.styles.js";
import { getTeamName } from "../../utils/common/functions";
import ExtraMarketFilters from "./ExtraMarketFilters.js";
import { BRANDNAME } from "../../../utils/constant.js";
import MarketAccordian from "./MarketAccordian.js";
import { getExtraMarketsStart } from "../../../redux-saga/redux/extraMarkets/index.js";
import { extraMarketLimit } from "../../utils/common/constants.js";

function createOrUpdateMetaTag (propertyName, propertyContent) {
  // Check if the meta tag already exists
  let metaTag = document.querySelector(`meta[property="${propertyName}"]`);

  if (metaTag) {
    // If the meta tag exists, update its content
    metaTag.setAttribute("content", propertyContent);
  } else {
    // If the meta tag doesn't exist, create a new one
    metaTag = document.createElement("meta");
    metaTag.setAttribute("property", propertyName);
    metaTag.setAttribute("content", propertyContent);

    // Append the new meta tag to the <head> element
    document.head.appendChild(metaTag);
  }
}

const Loader = () => {
  const classes = useStyles();
  return (
    <Grid className={classes.circulerLoader} container>
      {Array.from({ length: 48 }).map((_, i) => (
        <Grid xs={3.8} key={i}>
          <Skeleton />
        </Grid>
      ))}
    </Grid>
  );
};
const MarketContent = ({ Match }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const dispatch = useDispatch();
  const matchDetails = useSelector(
    (state) => state.sportbook.extraMarkets.matchDetails
  );
  // const { totalMarket } = useSelector((state) => state.sportbook.extraMarkets);

  const { marketLoading, hasNext, page } = useSelector(
    (state) => state.sportbook.extraMarkets
  );
  const matchMarketCountSelector = createSelector(
    (state) => state?.sportbook?.extraMarkets?.matchMarkets,
    (matchMarkets) => Object.keys(matchMarkets)
  );
  const matchMarketCount = useSelector(matchMarketCountSelector);
  const matchMarketIds = useSelector(
    (state) => state.sportbook.extraMarkets.matchMarketIds
  );
  const { language } = useSelector((state) => state.sportbook.languages);

  const { t } = useTranslation();

  const classes = useStyles();

  const matchData = {
    ...Match,
    ...matchDetails
  };
  const homeTeamName = useMemo(
    () => getTeamName(matchData?.teams, "home", language),
    [language, matchData?.teams]
  );
  const awayTeamName = useMemo(
    () => getTeamName(matchData?.teams, "away", language),
    [language, matchData?.teams]
  );

  const fetchMoreExtraMarkets = useCallback(
    (page, hasNext) => () => {
      if (hasNext)
        dispatch(
          getExtraMarketsStart({
            isLive: Match?.isLive,
            matchId: Match?.matchId,
            categoryId: selectedCategory === "All" ? null : selectedCategory,
            page: page + 1,
            limit: extraMarketLimit
          })
        );
    },
    [Match?.isLive, Match?.matchId, dispatch, selectedCategory]
  );
  useEffect(() => {
    if (homeTeamName && awayTeamName) {
      createOrUpdateMetaTag("og:title", BRANDNAME);
      createOrUpdateMetaTag(
        "og:description",
        `${homeTeamName} V/S ${awayTeamName}`
      );
      createOrUpdateMetaTag("og:url", window.location.href);
    }
  }, [homeTeamName, awayTeamName]);

  return (
    <>
      <ExtraMarketFilters
        Match={Match}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <Grid className={classes.sportsAccordian}>
        <InfiniteScroll
          dataLength={matchMarketIds?.length}
          next={fetchMoreExtraMarkets(page, hasNext)}
          hasMore={hasNext}
          loader={<div className={classes.loader}><CircularProgress size={30}/> </div>}
          scrollThreshold
          scrollableTarget={isMobile ? null : "extramarketcontainer"}
          endMessage={
            matchMarketIds?.length  &&    <p style={{ textAlign: 'center',color:"white",paddingTop:"40px" }}>
              <b>Yay! You have seen it all</b>
            </p>
          }
        >
          {marketLoading && page === 1 && <Loader />}
          {((!marketLoading && page === 1 && matchMarketIds?.length) ||
            (page !== 1 && matchMarketIds?.length)) &&
            matchMarketCount &&
            matchMarketIds?.map((matchMarketId) => (
              <MarketAccordian
                key={matchMarketId}
                homeTeamName={homeTeamName}
                awayTeamName={awayTeamName}
                matchData={matchData}
                matchMarketId={matchMarketId}
              />
            ))}

          {!marketLoading && !matchMarketIds?.length && (
            <Grid textAlign="center">
              {t("SPORTSEVENTS.MARKETS_NOT_AVAILABLE")}
            </Grid>
          )}
        </InfiniteScroll>
      </Grid>
    </>
  );
};

export default MarketContent;
