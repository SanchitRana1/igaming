import React, { forwardRef, useRef } from "react";

import { useSelector } from "react-redux";
import { Button, Grid, Skeleton, Tab, Tabs } from "@mui/material";

import { compareInString, getName, processImageURL } from "../../utils/common/functions";
import useStyles from "../../sportsbookPages/SportsBookHome/SportsBookHome.styles";
import { DefaultImage } from "../../utils/common/constants";

const SportButton = forwardRef(
  ({ sport, handleSportClick, selectedSportId }, ref) => {
    const classes = useStyles();
    const { language } = useSelector((state) => state.sportbook.languages);
    SportButton.displayName = "SportButton";
    const myElementRef = useRef(null);
    return (
      <Button
        ref={ref}
        variant="contained"
        onClick={() => {
          handleSportClick(sport?.sportId);
        }}
        className={
          compareInString(selectedSportId, sport?.sportId)
            ? classes.btnPrimaryActiveSportTab
            : classes.btnPrimarySportTab
        }
      >
        {compareInString(selectedSportId, sport?.sportId) ? (
          <img
            className={classes.SportButtonFilter}
            src={sport?.imageUrl || DefaultImage}
            onError={() => {
              if (myElementRef?.current) {
                myElementRef.current.src = DefaultImage;
              }
            }}
            ref={myElementRef}
            alt="Events"
          />
        ) : (
          <img
            src={sport?.imageUrl || DefaultImage}
            onError={() => {
              if (myElementRef?.current) {
                myElementRef.current.src = DefaultImage;
              }
            }}
            ref={myElementRef}
            alt="Events"
          />
        )}

        {getName(sport?.sportName, language)}
      </Button>
    );
  }
);

const Filters = ({
  handleSportClick,
  loading,
  selectedSportId,
  sports,
  matchType
}) => {
  const classes = useStyles();

  return (
    <Grid
      className={
        `${classes.sportsAccordianFilterWrap} sportsAccordianFilterWrap`
      }
    >
      <Tabs
        variant="scrollable"
        scrollButtons
        allowScrollButtonsMobile
        aria-label="scrollable force tabs example"
        value={false}
      >
        {sports?.length &&
          !loading &&
          sports.map((sport) => (
            <Tab
              label="Item One"
              key={sport?.sportId}
              component={() => (
                <SportButton
                  sport={sport}
                  handleSportClick={handleSportClick}
                  selectedSportId={selectedSportId}
                  matchType={matchType}
                />
              )}
            />
          ))}
        {loading &&
          Array.from({ length: 8 }).map((item, i) => (
            <Tab
              key={i}
              component={() => <Skeleton className={classes.sportSkelton} />}
            />
          ))}
      </Tabs>
    </Grid>
  );
};

export default React.memo(Filters);
