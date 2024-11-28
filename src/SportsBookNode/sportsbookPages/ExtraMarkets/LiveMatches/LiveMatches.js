import React from "react";

import { useSelector } from "react-redux";
import { Skeleton } from "@mui/material";

import useStyles from "../ExtraMarkets.styles";
import MatchCard from "./MatchCard/index";

const LiveMatches = ({ liveMatches }) => {
  const classes = useStyles();
  const { loading } = useSelector(
    (state) => state.sportbook.matches.livematches
  );

  return (
    <>
      {!loading ? (
        <MatchCard Matches={liveMatches} isLive liveScore="" />
      ) : (
        <Skeleton variant="rounded" className={classes.skeletonWrap} />
      )}
    </>
  );
};

export default LiveMatches;
