import React, { useEffect } from "react";

import { Button, Grid, Typography } from "@mui/material";
import { ArrowDropUp } from "@mui/icons-material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useSelector } from "react-redux";

import useStyles from "./sportsSelect.style.js";
import { getName } from "../../utils/common/functions.js";
import { DefaultImage } from "../../utils/common/constants.js";
import ImageRef from "../../ImageRef/index.js";

const SportsSelect = ({
  sportId,
  selectedSport,
  selectSport,
  style,
  extraMarketSelectedSport,
  dontAutoSelectInitialSport
}) => {
  const { language } = useSelector((state) => state.sportbook.languages);
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const { sports, loading } = useSelector((state) => state.sportbook.filters);

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelectSports = (sport) => {
    selectSport(sport);
    handleClose();
  };

  const extraMarketLiveSport = sports?.filter(
    (sport) => sport?.sportId === extraMarketSelectedSport?.sportId
  );

  useEffect(() => {
    if (extraMarketLiveSport?.length) {
      handleSelectSports(extraMarketLiveSport[0]);
    } else if (sports?.length && !dontAutoSelectInitialSport) {
      handleSelectSports(sports[0])
    };
  }, [extraMarketLiveSport[0]?.sportId, sports]);

  if (style)
    return (
      <>
        {" "}
        <Button
          id="basic-button"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          className={style}
          disabled={!sports?.length}
        >
          <ImageRef image={selectedSport?.imageUrl} />
          <span>{getName(selectedSport?.sportName, language) || 'Select Sport'}</span>
          {open ? <ArrowDropUp /> : <ArrowDropDownIcon />}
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

          {!loading
            ? sports?.length
              ? sports.map((item) => (
                <MenuItem
                  onClick={() => handleSelectSports(item)}
                  key={item?.sportId}
                >
                  {item.imageUrl ? (
                    <ImageRef image={item?.imageUrl} />
                  ) : (
                    <img
                      height="25"
                      width="25"
                      src={DefaultImage}
                      className={classes.leagueIcon}
                      alt="League Icon"
                    />
                  )}
                  <Typography>
                    {getName(item?.sportName, language)}
                  </Typography>
                </MenuItem>
              ))
              : null
            : null}
        </Menu>
      </>
    );
  return (
    <Grid className={style || classes.countryFilter}>
      <Button
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        className={classes.btnPrimary}
        disabled={!sports?.length}
      >
        <ImageRef image={selectedSport?.imageUrl} />

        <span>{getName(selectedSport?.sportName, language)}</span>
        {open ? <ArrowDropUp /> : <ArrowDropDownIcon />}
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
        {!loading
          ? sports?.length
            ? sports.map((item) => (
              <MenuItem
                onClick={() => handleSelectSports(item)}
                key={item?.sportId}
              >
                {item.imageUrl ? (
                  <ImageRef image={item?.imageUrl} />
                ) : (
                  <img
                    height="25"
                    width="25"
                    src="/images/sportsbook/default-sport.svg"
                    className={classes.leagueIcon}
                    alt="League Icon"
                  />
                )}
                <Typography>
                  {getName(item?.sportName, language)}
                </Typography>
              </MenuItem>
            ))
            : null
          : null}
      </Menu>
    </Grid>
  );
};

export default SportsSelect;
