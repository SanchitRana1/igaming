import React from "react";

import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import {
  Grid,
  IconButton,
  PaginationItem,
  Pagination,
  Skeleton
} from "@mui/material";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import Loader from "components/ui-kit/Loader/index";
import { LOADER_HANDLER_TYPES } from "constants/index";
import useStyles from "../ExtraMarkets.styles";
import LiveMatches from "./LiveMatches.js";

const MatchesWrap = ({ selectedSport, fetchLiveMatches }) => {
  const { t } = useTranslation();
  const classes = useStyles();

  const { matches, loading, totalPage, currentPage } = useSelector(
    (state) => state.sportbook.matches.livematches
  );

  const handlePagination = (e, page) => {
    fetchLiveMatches(selectedSport, page);
  };
  return (
    <>
      {loading ? (

        <Grid item className={classes.matchLoader}>
          <Loader variant={LOADER_HANDLER_TYPES.content} />
          {/* {Array.from({ length: 3 })?.map((_, i) => (
            <Grid key={i}>
              <Skeleton />
            </Grid>
          ))} */}
        </Grid>
      ) : matches.length ? (
        <>
          <LiveMatches liveMatches={matches} />
          <Grid item className={classes.noGamesMsgWrap}>
            {parseInt(totalPage) > 1 ? (
              <Pagination
                page={parseInt(currentPage)}
                count={parseInt(totalPage)}
                onChange={handlePagination}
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
              />
            ) : null}
          </Grid>
        </>
      ) : (
        <Grid item className={classes.noGamesMsgWrap}>
          <h1>{t("SPORTSEVENTS.MATCHES_NOT_AVAILABLE")}</h1>
        </Grid>
      )}
    </>
  );
};

export default MatchesWrap;
