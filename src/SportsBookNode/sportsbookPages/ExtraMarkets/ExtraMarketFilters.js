import React, { useCallback, useEffect } from "react";
import { createSelector } from "@reduxjs/toolkit";

import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Grid, Skeleton, Tab, Tabs } from "@mui/material";
import { useTranslation } from "react-i18next";

import useStyles from "./ExtraMarkets.styles";
import { getExtraMarketFilterStart } from "../../../redux-saga/redux/extramarketFilter/index";
import {
  EXTRA_MARKET_NAMES,
  extraMarketLimit
} from "../../utils/common/constants";
import { getName } from "../../utils/common/functions";
import { getExtraMarketsStart } from "../../../redux-saga/redux/extraMarkets/index";

const ExtraMarketFilters = ({
  Match,
  selectedCategory,
  setSelectedCategory
}) => {
  const { language } = useSelector((state) => state.sportbook.languages);
  const { t } = useTranslation();
  const classes = useStyles();
  const dispatch = useDispatch();
  const location = useLocation();
  const match = location?.state?.data ? location?.state?.data : Match;
  const { totalMarket } = useSelector((state) => state.sportbook.extraMarkets);
  const { extramarketData, loading } = useSelector(
    (state) => state.sportbook.extramarketFilter
  );

  const matchMarketCountSelector = createSelector(
    (state) => state?.sportbook?.extraMarkets?.matchMarkets,
    (matchMarkets) => Object.keys(matchMarkets)
  );
  const matchMarketCount = useSelector(matchMarketCountSelector);
  

  

  useEffect(() => {
    if (match?.matchId) {
      dispatch(getExtraMarketFilterStart({ matchId: match?.matchId }));
    }
  }, [dispatch, match?.matchId]);


  const handleMarketSelect = (extraMarket) => {
    const element = document.getElementById("extramarketcontainer");
    element.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    dispatch(
      getExtraMarketsStart({
        isLive: match?.isLive,
        matchId: match?.matchId,
        categoryId: extraMarket === "All" ? null : extraMarket?.id,
        page: 1,
        limit: extraMarketLimit
      })
    );
    if (extraMarket?.id) {
      setSelectedCategory(extraMarket?.id);
    } else {
      setSelectedCategory(extraMarket);
    }
  };

  const getCategoryButtonClass = useCallback(
    (selectedId) => {
      if (selectedCategory === selectedId) {
        return classes.btnPrimaryActiveOnFilter;
      }
      return classes.btnPrimaryOnFilter;
    },
    [classes, selectedCategory]
  );
  const skeletons = Array(5).fill(null);

  return (
    <Grid className={classes.countryFilter}>
      {loading ? (
        skeletons.map((_, index) => (
          <Grid key={index}>
            <Skeleton
              variant="round"
              animation="wave"
              className={classes.skeleton}
            />
          </Grid>
        ))
      ) : (
        <Tabs
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          TabIndicatorProps={{
            style: { display: "none" }
          }}
          value="all"
        >
          <Tab
            label={
              <div className={classes.countWrapper}>
                <span className={classes.extraMarketName}>
                  {" "}
                  {`${t(EXTRA_MARKET_NAMES.All)}`}
                </span>
                <span>{` ${matchMarketCount?.length > totalMarket ? matchMarketCount?.length : totalMarket}`}</span>
              </div>
            }
            onClick={() => handleMarketSelect("All")}
            variant="contained"
            className={`${selectedCategory === "All"
              ? classes.btnPrimaryActiveOnFilter
              : classes.btnPrimaryOnFilter
              }`}
            value="all"
          />
          {extramarketData.length
            ? extramarketData.map((extraMarket) => (
              <Tab
              label={
                <div className={classes.countWrapper}>
                    <span className={classes.extraMarketName}>
                      {" "}
                      {`${getName(JSON.parse(extraMarket?.name), language)}`}
                    </span>
                    <span>{` ${extraMarket?.totalMarkets}`}</span>
                  </div>
                }
                onClick={() => handleMarketSelect(extraMarket)}
                key={extraMarket?.id}
                value={extraMarket}
                variant="contained"
                className={getCategoryButtonClass(extraMarket?.id)}
              />
            ))
            : null}
        </Tabs>
      )}
    </Grid>
  );
};

export default ExtraMarketFilters;
