/* eslint-disable react/no-array-index-key */
/* eslint-disable no-nested-ternary */
import React, { useState } from "react";

import { useTranslation } from "react-i18next";
import { Button, Grid, InputAdornment, TextField, Typography,Tooltip } from "@mui/material";
import { useSelector } from "react-redux";
import { ArrowDropUp } from "@mui/icons-material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import { openErrorToaster } from "helpers/toaster.helpers";
import LocationFlag from "../LocationFlag";
import { getName } from "../../utils/common/functions";
import useStyles from "./CountrySelect.style";

const { flagsData } = await import("../../utils/common/flags");

const CountrySelect = ({
  country,
  handleLocationSelection,
  selectorFn,
  tournament,
  selectCountry,
  style,
  setIsCountryOpen,
  isCountryOpen,
  setIsTournamentOpen,
  isTournamentOpen,
  resultFilter,
  isTournament
}) => {
  const fetchedData = useSelector(selectorFn);
  const { t } = useTranslation()

  const { language } = useSelector((state) => state.sportbook.languages);
  const { topCountry, } = useSelector(
    (state) => state?.sportbook?.filters
  );
  const [anchorEl, setAnchorEl] = useState(null);
  const [search, setSearch] = useState(null)
  const classes = useStyles();
  const open = Boolean(anchorEl);
  const handleClick = () => {
    if (!fetchedData.length) {
      openErrorToaster({ message: "Please select sport first" })
      return
    }

    if (resultFilter) {
      if (!isTournament) {
        if (isTournamentOpen) return
        setIsCountryOpen((prev) => !prev)
      }
      else {
        if (isCountryOpen) return
        setIsTournamentOpen((prev) => !prev)
      }
    }
    setAnchorEl((prev) => !prev);
    setSearch(null)
  };

  const handleClose = () => {
    setAnchorEl((prev) => !prev);
    if ((isCountryOpen || isTournamentOpen) && resultFilter) {
      setIsCountryOpen(false)
      setIsTournamentOpen(false)
    }
  };

  const countryName = tournament
    ? tournament.Country?.countryName
    : country?.countryName;

  const handleSearch = (event) => {
    setSearch(event.target.value)
  }



  let filteredCountryList = fetchedData?.length && fetchedData?.filter((countryData) => {
    const leagueOrCountryName = tournament ? countryData?.tournamentName : countryData?.countryName;

    const lowercaseCountryName = getName(leagueOrCountryName, language)?.toLowerCase();
    const lowercaseSearch = search?.toLowerCase();

    return lowercaseCountryName?.includes(lowercaseSearch)
  })


  let filteredTopCountryList = topCountry?.filter((countryDetails) => {
    const lowercasetopCountryName = getName(countryDetails?.countryName, language)?.toLowerCase();
    const lowercaseSearch = search?.toLowerCase();

    return lowercasetopCountryName?.includes(lowercaseSearch)
  })

  if (!filteredCountryList?.length && !filteredTopCountryList?.length && !search) {
    filteredCountryList = fetchedData
    filteredTopCountryList = topCountry
  }

  return (
    // eslint-disable-next-line react/jsx-filename-extension
    <>
     {/* <-----------------------------Location filter starts-----------------------------------------------> */}
     <Tooltip title="please select sport first" placement="right"arrow TransitionProps={{ timeout: 600 }}>
      <Button
        id="basic-button"
        onClick={handleClick}
        disabled={!fetchedData.length}
        className={style || classes.btnPrimary}
      >
        <LocationFlag locationId={flagsData[getName(countryName, "en")]} />
        <span>
          {tournament
            ? getName(tournament?.tournamentName, language)
            : countryName
              ? getName(countryName, language)
              : selectCountry}
        </span>
        {open ? <ArrowDropUp /> : <ArrowDropDownIcon />}
      </Button>
      </Tooltip>
      {anchorEl &&
        <Grid className={`${!tournament && classes.countryListWrapper} ${isCountryOpen && classes.resultCountryFilter} ${tournament && classes.tournamentWrapper}`}>

          <Grid className={classes.searchWrapper}>
            <TextField
              label={search === null ? t("HEADER.FILTER") : null}
              id="outlined-basic"
              variant="outlined"
              InputLabelProps={{ shrink: false }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <img src="/images/sportsbook/magnify.svg" alt="search" />
                  </InputAdornment>
                ),
              }}
              className={classes.searchCountry} onChange={handleSearch} value={search} />
          </Grid>
          {/* <------------------------------------------------- Top country list start -------------------------------------->  */}
          {!tournament &&
            !!filteredTopCountryList?.length &&
            <>
              <Grid className={classes.topCountryHeaderWrapper}>
                <Typography className={classes.topCountryHeader}> <img src="/images/sportsbook/star.svg" alt="star" />{t("HEADER.TOP_COUNTRIES")}</Typography>
              </Grid>
              {filteredTopCountryList?.map((countryDetails, index) => (
                <Grid className={classes.customDropdownAccordian} key={index}>
                  <Button
                    onClick={() => {
                      handleLocationSelection(countryDetails);
                      handleClose();
                    }}
                    variant="contained"
                  >
                    <LocationFlag
                      locationId={
                        flagsData[
                        getName(
                          countryDetails?.countryName,
                          "en"
                        )
                        ]
                      }
                    />
                    <Typography className={classes.locationName} variant="h6"> {getName(
                      countryDetails?.countryName,
                      language
                    ) || null}</Typography>

                  </Button>
                </Grid>
              ))}
            </>
            //   :
            // <Typography className={classes.countryNotAvailable}>{t("HEADER.TOP_COUNTRIES_NOT_AVAILABLE")}</Typography>
          }

          {/* <------------------------------------------------- Top country list ends -------------------------------------->  */}

          {/* <------------------------------------------------- country list start -------------------------------------->  */}
          <Grid className={classes.topCountryHeaderWrapper}>
            <Typography className={classes.topCountryHeader}> <img src="/images/sportsbook/orderIcon.svg" alt="star" />{t("HEADER.Order")}</Typography>
          </Grid>

          {filteredCountryList?.length ?
            filteredCountryList?.map((item) => {
              // const countryName = tournament
              //   ? item.Country?.countryName
              //   : item?.countryName;
              const leagueOrCountryName = tournament
                ? item?.tournamentName
                : item?.countryName;

              return (
                <Grid className={classes.customDropdownAccordian}>

                  <Button
                    onClick={() => {
                      handleLocationSelection(item);
                      handleClose();
                    }}
                    variant="contained"
                  >
                    {/* <LocationFlag
                      locationId={flagsData[getName(countryName, "en")]}
                    /> */}

                    <Typography className={classes.locationName} variant="h6">
                      {getName(leagueOrCountryName, language)}
                    </Typography>
                  </Button>
                </Grid>
              );
            }) : <Typography className={classes.countryNotAvailable}> {tournament ? t("HEADER.TOURNAMENT_NOT_AVAILABLE") : t("HEADER.COUNTRIES_NOT_AVAILABLE")}</Typography>
          }

          {/* <------------------------------------------------- country list ends -------------------------------------->  */}
        </Grid>
      }

    </>
  );
}

export default CountrySelect;
