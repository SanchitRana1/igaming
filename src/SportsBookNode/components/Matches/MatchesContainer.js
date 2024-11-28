import React, { useCallback, useState } from "react";

import { useParams, useLocation } from "react-router-dom";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import { Grid, Pagination, PaginationItem, IconButton } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import LazyLoad from "react-lazy-load";
import { isMobile } from "react-device-detect";

import TopSponsoredEvent from "../../sportsbookPages/SportsBookHome/TopSponsoredEvent/index.js";
import useStyles from "./matches.style.js";
import GameCardSection from "../SkeltonLoaders/GameCardSection.js";
import MatchCard from "../MatchCard/index";
import MatchRows from "../MatchRows/index.js";

const MatchesContainer = (props) => {
  const { t } = useTranslation();
  const params = useParams();
  const location = useLocation()
  const sportId = params?.sportId;
  const { loading, totalPage, matches } = useSelector(props?.selectorFn);
  const sportLoading = useSelector((state) => state.sportbook.filters.loading);
  const { toggle } = useSelector((state) => state.sportbook.matches);
  const { selectedSportId } = props;
  const classes = useStyles();
  const [openMarkets, toggleMarkets] = useState();
  const handleOtherMarketOpen = useCallback(
    (providerMatchId) => {
      if (openMarkets === providerMatchId) {
        toggleMarkets("");
        return;
      }
      toggleMarkets(providerMatchId);
    },
    [openMarkets]
  );

  const isTop = sportId === "home" && props.matchType === "top";
  return (
    <Grid container>
      <Grid item xs={12} md={12} lg={isTop ? 6 : 12} xl={isTop ? 8 : 12}>
        <Grid container spacing={1}>
          {(loading || sportLoading) && (
            <GameCardSection
              isLive={props.matchType === "live"}
              isTop={
                !!(props.matchType === "top" && sportId === "home")
              }
            />
          )}

          {!!matches?.length &&
            !loading && toggle &&
            matches?.map((match, i) => (
              <MatchCard
                key={match?.matchId}
                match={match}
                selectedSportId={selectedSportId}
                handleOtherMarketOpen={handleOtherMarketOpen}
                openMarkets={openMarkets}
                matchType={props.matchType}
              />
            ))}

{!!matches?.length &&
            !loading && !toggle &&
            matches?.map((match, i) => (
              <MatchRows
                key={match?.matchId}
                match={match}
                selectedSportId={selectedSportId}
                handleOtherMarketOpen={handleOtherMarketOpen}
                openMarkets={openMarkets}
                matchType={props.matchType}
              />

           
            ))

           
            }

          {!matches?.length && !loading && !sportLoading && (
            <Grid item className={classes.noGamesMsgWrap}>
              {location.pathname.includes("Favorites") ? <h1>Favorite {t("SPORTSEVENTS.MATCHES_NOT_AVAILABLE")}</h1> : <h1>{t("SPORTSEVENTS.MATCHES_NOT_AVAILABLE")}</h1>}
            </Grid>
          )}

          {!!matches?.length && !loading && !sportLoading && (
            <Grid item className={classes.noGamesMsgWrap}>
              {(totalPage > 1) && <Pagination
                page={props?.page}
                count={totalPage}
                onChange={props?.paginationHandler}
                renderItem={(item) => (
                  <PaginationItem
                    components={{
                      next: () => (
                        <IconButton
                          disableRipple
                          className={classes.paginationIconWrap}
                        >
                          <ArrowRightIcon />
                        </IconButton>
                      ),
                      previous: () => (
                        <IconButton
                          disableRipple
                          className={classes.paginationIconWrap}
                        >
                          <ArrowLeftIcon />
                        </IconButton>
                      )
                    }}
                    {...item}
                  />
                )}
              />}
            </Grid>
          )}
        </Grid>
      </Grid>

      {isTop && isMobile && (
        <LazyLoad
          width="100%"
          height={isMobile ? "660px" : "740px"}
          threshold={0.3}
        >
          <Grid item xs={12} md={12} lg={6} xl={4}>
            <TopSponsoredEvent />
          </Grid>
        </LazyLoad>
      )}
      {isTop && !isMobile && (
        <Grid item xs={12} md={12} lg={6} xl={4}>
          <TopSponsoredEvent />
        </Grid>
      )}
    </Grid>
  );
};

export default React.memo(MatchesContainer);
