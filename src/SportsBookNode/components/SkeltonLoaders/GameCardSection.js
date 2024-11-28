import React from "react";

import { Grid, Skeleton } from "@mui/material";
import { isMobile } from "react-device-detect";

import useStyle from "./GameCardSection.styles";


const GameCardSection = ({
  skeleton,
  isLive = false,
  isTop = false
}) => {
  const innerSkeleton = Array.from({
    length: skeleton || (isTop && !isMobile ? 6 : 9)
  });
  const classes = useStyle();

  return (
    <Grid container spacing={2} mt={0}>
      {innerSkeleton.map((index) => (
        <Grid
          key={index}
          item
          xs={12}
          md={isTop ? 12 : 12}
          lg={isTop ? 6 : 6}
          xl={isTop ? 6 : 4}
        >
          <Skeleton variant="text" sx={{ fontSize: "1rem" }} />
          <Skeleton className={classes.skeletonStatus} variant="text" />
          <div className={classes.skeletonTeamWrap}>
            <Skeleton
              className={classes.skeletonTeamName}
              variant="rounded"
            />
            <div style={{ display: "flex" }}>
              {isLive && (
                <>
                  <Skeleton
                    className={classes.skeletonTeamScore}
                    variant="rounded"
                  />
                  <Skeleton
                    className={classes.skeletonTeamScore}
                    variant="rounded"
                  />
                </>
              )}
            </div>
          </div>
          <div className={classes.skeletonTeamWrap}>
            <Skeleton
              className={classes.skeletonTeamName}
              variant="rounded"
            />
            <div style={{ display: "flex" }}>
              {isLive && (
                <>
                  <Skeleton
                    className={classes.skeletonTeamScore}
                    variant="rounded"
                  />
                  <Skeleton
                    className={classes.skeletonTeamScore}
                    variant="rounded"
                  />
                </>
              )}
            </div>
          </div>
          <Skeleton
            className={classes.ExtramarketName}
            variant="rounded"
          />
          <div className={classes.skeletonbtnWrap}>
            <Skeleton className={classes.skeletonbtn} variant="rounded" />
            <Skeleton className={classes.skeletonbtn} variant="rounded" />
            <Skeleton className={classes.skeletonbtn} variant="rounded" />
          </div>
        </Grid>
      ))}
    </Grid>
  );
}

export default GameCardSection
