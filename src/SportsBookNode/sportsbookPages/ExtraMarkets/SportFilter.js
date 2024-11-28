import React, { useEffect } from "react";

import { Button, Grid, Typography } from "@mui/material";
import { ArrowDropUp } from "@mui/icons-material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useSelector } from "react-redux";

import useStyles from "./ExtraMarkets.styles.js";
import { getName } from "../../utils/common/functions.js";

const SportFilter = ({ sportId, selectedSport, selectSport }) => {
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

  useEffect(() => {
    if (sports?.length) handleSelectSports(sports[0]);
  }, [sports]);

  return (
    <Grid className={classes.countryFilter}>
        <Button
          id="basic-button"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          className={classes.btnPrimary}
          disabled={!sports?.length}
        >
          {selectedSport?.imageUrl ? (
            <img
              src={
                selectedSport?.imageUrl ||
                "/images/sportsbook/default-sport.svg"
              }
              alt="Sport"
            />
          ) : null}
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
                        <img
                          src={
                            item.imageUrl || "/images/sportsbook/no-bets.svg"
                          }
                          className={classes.leagueIcon}
                          alt="League Icon"
                        />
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

export default SportFilter;
