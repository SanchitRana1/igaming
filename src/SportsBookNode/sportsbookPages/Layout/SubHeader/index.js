import React, {  useState } from "react";

import {  useParams, useLocation } from "react-router-dom";
import {  Grid } from "@mui/material";


import useStyles from "./SbHeader.styles";
import SportsWrap from "./SportsWrap";
// import { setSearchEnable } from "../../../../redux-saga/redux/filters/index";

const SubHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const classes = useStyles();

 
 
  // useEffect(() => {
  //   if (
  //     isHomeOrLiveOrScheduleOrFav ||
  //     location.pathname !== SPORTBOOK_ROUTES.HOMEPAGE
  //   ) {
  //     dispatch(setSearchEnable(false));
  //   }
  // }, [dispatch, sportId, isHomeOrLiveOrScheduleOrFav, location.pathname]);

  
 
  const handleMenuOpen = () => {
    setMenuOpen((prevState) => !prevState);
  };

  return (
    <Grid className={classes.sportsBookSubHeader}>
      <SportsWrap
        location={location}
        menuOpen={menuOpen}
        handleMenuOpen={handleMenuOpen}
        setMenuOpen={setMenuOpen}
      />
    </Grid>
  );
}

export default SubHeader
