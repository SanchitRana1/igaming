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

import { getName , processImageURL } from "../../../utils/common/functions";
import { DefaultImage } from "../../../utils/common/constants";
import useStyles from "../SportsBookHome.styles";
import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";

const TopSportsMob = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const { t } = useTranslation();
  const classes = useStyles();
  const { topSports, loading } = useSelector(
    (state) => state?.sportbook?.filters
  );
  const { language } = useSelector((state) => state.sportbook.languages);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSportClick = (topSportDetails) => {
    navigate(SPORTBOOK_ROUTES.HOME + topSportDetails?.sportId);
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
          <img src="/images/sportsbook/New-highlight-Y.svg" alt="Star Icon" />
        ) : (
          <img src="/images/sportsbook/New-highlight-W.svg" alt="Star Icon" />
        )}
        <span>{t("LEFT_SIDEBAR.TOPSPORTS")}</span>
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
        {loading ? (
          <Grid className={classes.circulerLoader} textAlign="center">
            {Array(8)
              .fill(null)
              .map((_, index) => (
                <Skeleton key={index} width={140} />
              ))}
          </Grid>
        ) : topSports?.length ? (
          topSports?.map((topSportDetails) => (
              <MenuItem
                key={topSportDetails?.sportId}
                onClick={() => handleSportClick(topSportDetails)}
              >
                <img
                  className={classes.sportImages}
                  src={
                    processImageURL(topSportDetails?.imageUrl) || DefaultImage
                  }
                  alt="League Icon"
                />
                <Typography>
                  {getName(topSportDetails?.sportName, language)}
                </Typography>
              </MenuItem>
            ))
        ) : (
          <Typography textAlign="center">
            {t("SB_HOME.SPORTS_UNAVAILABLE")}
          </Typography>
        )}
      </Menu>
    </>
  );
};

export default TopSportsMob;
