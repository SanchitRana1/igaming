import React from "react";

import { Link, useParams } from "react-router-dom";
import { Box, Grid, Tooltip } from "@mui/material";
import HomeIcon from '@mui/icons-material/Home';
import { isMobile } from "react-device-detect";
import { useSelector } from "react-redux";

import useStyles from "./SbHeader.styles";
import HighlightSports from "./HighlightSports";
import SportsDropDown from "./SportsDropDown";
import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";

const SportsWrap = ({ location, menuOpen, handleMenuOpen, setMenuOpen }) => {
  const params = useParams();
  const sportId = params?.sportId;
  const classes = useStyles();
  const sportExist = useSelector((state) => state.sportbook.filters.sports);
  return (
    <>
      <Grid className={classes.sportsBookSubHeaderLeft}>
        <Link
          to={`${SPORTBOOK_ROUTES.HOME}home`}
          onClick={() => setMenuOpen(false)}
        >
          <Tooltip
            title="Home"
            placement="top"
            arrow
            classes={{
              tooltip: classes.toolTipWrap,
              arrow: classes.toolTipArrow
            }}
          >
              <HomeIcon />  
          </Tooltip>
        </Link>
        <Link
          to={`${SPORTBOOK_ROUTES.HOME}live`}
          onClick={() => setMenuOpen(false)}
        >
          <Tooltip
            title="Live"
            placement="top"
            arrow
            classes={{
              tooltip: classes.toolTipWrap,
              arrow: classes.toolTipArrow
            }}
          >
            <img
              className={classes.liveIconImg}
              src={`/images/sportsbook/${sportId === "live" ? "Live Yellow.svg" : "Live White.svg"
                }`}
              alt="Sports Icon"
            />
          </Tooltip>
        </Link>

        <HighlightSports setMenuOpen={setMenuOpen} />

        <Box onClick={() => handleMenuOpen()} className={`${classes.link}`}>
          {isMobile && !!sportExist?.length && (
            <img
              src={`/images/sportsbook/${menuOpen ? "Menu Yellow.svg" : "Menu white.svg"
                }`}
              alt="Sports Icon"
            />
          )}
          {!isMobile && (
            <img
              src={`/images/sportsbook/${menuOpen ? "arrow-down-Y.webp" : "arrow-down-W.webp"
                }`}
              alt="Sports Icon"
            />
          )}
        </Box>
      </Grid>
      <Grid
        className={
          menuOpen ? classes.sportsMegaMenuActive : classes.sportsMegaMenu
        }
      >
        {menuOpen ? <SportsDropDown setMenuOpen={setMenuOpen} /> : null}
      </Grid>
    </>
  );
};

export default SportsWrap;
