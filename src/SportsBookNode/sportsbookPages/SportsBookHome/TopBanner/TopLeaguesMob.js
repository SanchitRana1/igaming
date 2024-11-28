import React from "react";

import {
  Button,
  Grid,
  Menu,
  MenuItem,
  Skeleton,
  Typography
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import LocationFlag from "../../../components/LocationFlag";
import { getName } from "../../../utils/common/functions";
import useStyles from "../SportsBookHome.styles";
import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";

const { flagsData } = await import("../../../utils/common/flags.js");
const TopLeaguesMob = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const classes = useStyles();
  const { t } = useTranslation();

  const { topleagues, topLeaguesLoading } = useSelector(
    (state) => state.sportbook.filters
  );
  const { language } = useSelector((state) => state.sportbook.languages);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLeagueClick = (leagueData) => {
    navigate(
      `${SPORTBOOK_ROUTES.HOME +
        leagueData?.sportId 
        }?countryId=${ 
        leagueData?.countryId 
        }&leagueId=${ 
        leagueData?.tournamentId}`
    );
    handleClose();
  };

  return (
    <>
      <Button
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        className={classes.btnPrimaryMobile}
      >
        {anchorEl ? (
          <img src="/images/sportsbook/Top-League-Y.svg" alt="Star Icon" />
        ) : (
          <img src="/images/sportsbook/Top-League-W.svg" alt="Star Icon" />
        )}
        <span>{t("LEFT_SIDEBAR.HEADING")}</span>
      </Button>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        className={classes.customDropdown}
        MenuListProps={{
          "aria-labelledby": "basic-button"
        }}
      >
        {topLeaguesLoading ? (
          <Grid className={classes.circulerLoader} textAlign="center">
            {Array(8)
              .fill(null)
              .map((_, index) => (
                <Skeleton key={index} width={140} />
              ))}
          </Grid>
        ) : topleagues?.length ? (
          topleagues?.map((league) => (
              <MenuItem
                onClick={() => handleLeagueClick(league)}
                key={league.league_id}
              >
                <LocationFlag
                  locationId={
                    flagsData[getName(league?.Country?.countryName, "en")]
                  }
                />
                <Typography>
                  {getName(league?.Country?.countryName, language)}
                </Typography>
              </MenuItem>
            ))
        ) : (
          <Typography textAlign="center">
            {t("SB_HOME.LEAGUES_UNAVAILABLE")}
          </Typography>
        )}
      </Menu>
    </>
  );
};

export default TopLeaguesMob;
