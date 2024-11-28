import React, { useCallback, useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Box, Button, Grid, Tab, Tabs } from "@mui/material";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { createSelector } from "@reduxjs/toolkit";

import { compareInString, getName } from "../../utils/common/functions.js";
import {
  getCountriesStart,
  resetLeagues,
  getLeaguesStart,
  getTopLeaguesStart
} from "../../../redux-saga/redux/filters/index.js";
import useStyles from "./CountryLeagues.style.js";
import LocationFlag from "../LocationFlag/index.js";
import CountrySelect from "../CountrySelect/index.js";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes.js";
import {
  DefaultImage,
  activeDefaultImage,
  tennisProviderSportId
} from "../../utils/common/constants.js";
import ImageRef from "../../ImageRef/index.js";

const { flagsData } = await import("../../utils/common/flags.js");
const CountryLeagueFilter = () => {
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const sportId = params?.sportId;
  const searchParams = new URLSearchParams(location.search);
  const countryId = searchParams.get("countryId");
  const leagueId = searchParams.get("leagueId");
  const classes = useStyles();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [countryName, setcountryName] = useState("");
  const globalCountries = useSelector(
    (state) => state.sportbook?.filters?.countries
  );

  const { leagues, topCountry, tennisTopleagues } = useSelector(
    (state) => state?.sportbook?.filters
  );
  const { language } = useSelector((state) => state.sportbook.languages);
  const countrySelector = useCallback(
    (state) => state.sportbook?.filters?.countries,
    []
  );

  const tennisSelector = createSelector(
    (state) => state.sportbook.filters.sports,
    (sports) =>
      sports.find((sport) => {
        if (compareInString(sport?.sportId, sportId)) {
          return sport;
        }
      })
  );
  const tennis = useSelector(tennisSelector);

  useEffect(() => {
    if (sportId) {
      dispatch(
        getCountriesStart({
          sportsId: sportId
        })
      );
      setcountryName("");
    }
    if (compareInString(tennis?.providerSportId, tennisProviderSportId)) {
      dispatch(
        getTopLeaguesStart({
          sportId,
          topLeagueSelectedSport: true
        })
      );
    }
  }, [dispatch, sportId, location.pathname, tennis?.providerSportId]);

  useEffect(() => {
    if (globalCountries?.length && countryId) {
      globalCountries?.forEach((country) => {
        if (compareInString(country.countryId, countryId)) {
          setcountryName(country?.countryName);
        }
      });
    }
  }, [globalCountries, countryId]);

  useEffect(() => {
    if (sportId && countryId)
      dispatch(
        getLeaguesStart({
          sportId,
          countryId
        })
      );
  }, [countryId, sportId, dispatch]);

  const handleLocationSelection = (countryDetails) => {
    if (countryDetails) {
      setcountryName(countryDetails?.countryName);
      navigate(
        `${SPORTBOOK_ROUTES.HOME +
        sportId 
        }?countryId=${ 
        countryDetails?.countryId}`
      );
    } else {
      navigate(SPORTBOOK_ROUTES.HOME + sportId);
      dispatch(resetLeagues());
      setcountryName("");
      dispatch(
        getCountriesStart({
          sportsId: sportId
        })
      );
    }
  };

  const handleTournament = (tournamentDetails) => {
    if (compareInString(tournamentDetails?.tournamentId, leagueId)) {
      navigate(`${SPORTBOOK_ROUTES.HOME + sportId  }?countryId=${  countryId}`);
      return;
    }
    navigate(
      `${SPORTBOOK_ROUTES.HOME +
      sportId 
      }?countryId=${ 
      countryId 
      }&leagueId=${ 
      tournamentDetails?.tournamentId}`
    );
  };

  const handleTopLeague = (tournamentDetails) => {
    if (compareInString(tournamentDetails?.tournamentId, leagueId)) {
      navigate(
        `${SPORTBOOK_ROUTES.HOME +
        sportId 
        }?countryId=${ 
        tournamentDetails?.countryId}`
      );
      return;
    }
    navigate(
      `${SPORTBOOK_ROUTES.HOME +
      sportId 
      }?countryId=${ 
      tournamentDetails?.countryId 
      }&leagueId=${ 
      tournamentDetails?.tournamentId}`
    );
  };

  return (
    <Grid container className={classes.sportsAccordianFilterWrap}>
      <Grid className={classes.filterLeft}>
        <CountrySelect
          country={{ countryName }}
          handleLocationSelection={handleLocationSelection}
          selectorFn={countrySelector}
          selectCountry={t("SPORTSEVENTS.SELECT_COUNTRY")}
        />

        <Button
          className={`${classes.btnPrimary} ${classes.popularCountriesBtn}`}
          disabled={!globalCountries.length || (!countryId && !leagueId)}
          onClick={() => handleLocationSelection(null)}
        >
          {t("MARKET.POPULAR")}
        </Button>
      </Grid>
      <Grid className={classes.filterRight}>
        {countryId
          ? !!leagues?.length && (
            <Tabs
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              aria-label="scrollable force tabs example"
            >
              {leagues?.map((leagueDetails, index) => (
                  <Box key={index}>
                    <Tab
                      label="item One"
                      component={() => (
                        <Button
                            onClick={() => handleTournament(leagueDetails)}
                            className={`${compareInString(
                              leagueDetails?.tournamentId,
                              leagueId
                            )
                                ? classes.btnPrimaryActive
                                : classes.btnPrimary
                              }`}
                          >
                            {!leagueDetails?.imageUrl ? (
                              <LocationFlag
                                locationId={
                                  flagsData[
                                  getName(
                                    leagueDetails?.Country?.countryName,
                                    "en"
                                  )
                                  ]
                                }
                              />
                            ) : compareInString(
                              leagueDetails?.tournamentId,
                              leagueId
                            ) ? (
                              <ImageRef
                                className={`${classes.sportImages} ${classes.activeDefaultSport}`}
                                image={leagueDetails?.imageUrl}
                                DefaultImageProp={activeDefaultImage}
                              />
                            ) : (
                              <ImageRef
                                className={classes.sportImages}
                                image={leagueDetails?.imageUrl}
                                DefaultImageProp={DefaultImage}
                              />
                            )}

                            {getName(
                              leagueDetails?.tournamentName,
                              language
                            ) || " "}
                          </Button>
                      )}
                    />
                  </Box>
                ))}
            </Tabs>
          )
          : compareInString(tennis?.providerSportId, tennisProviderSportId)
            ? !!tennisTopleagues?.length && (
              <Tabs
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                aria-label="scrollable force tabs example"
              >
                {tennisTopleagues?.map((leagueDetails, index) => (
                    <Box key={index}>
                      <Tab
                        label="item One"
                        component={() => (
                          <Button
                              onClick={() => handleTopLeague(leagueDetails)}
                              className={`${compareInString(
                                leagueDetails?.tournamentId,
                                leagueId
                              )
                                  ? classes.btnPrimaryActive
                                  : classes.btnPrimary
                                }`}
                            >
                              <LocationFlag
                                locationId={
                                  flagsData[
                                  getName(
                                    leagueDetails?.Country?.countryName,
                                    "en"
                                  )
                                  ]
                                }
                              />
                              {getName(
                                leagueDetails?.tournamentName,
                                language
                              ) || " "}
                            </Button>
                        )}
                      />
                    </Box>
                  ))}
              </Tabs>
            )
            : !!topCountry?.length && (
              <Tabs
                variant="scrollable"
                scrollButtons
                allowScrollButtonsMobile
                aria-label="scrollable force tabs example"
              >
                {topCountry &&
                  topCountry?.map((countryDetails, index) => (
                      <Box key={index}>
                        <Tab
                          label="item One"
                          component={() => (
                            <Button
                                onClick={() =>
                                  handleLocationSelection(countryDetails)
                                }
                                className={`${compareInString(
                                  countryDetails?.countryId === countryId
                                )
                                    ? classes.btnPrimaryActive
                                    : classes.btnPrimary
                                  }`}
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
                                {getName(
                                  countryDetails?.countryName,
                                  language
                                ) || " "}
                              </Button>
                          )}
                        />
                      </Box>
                    ))}
              </Tabs>
            )}
      </Grid>
    </Grid>
  );
};

export default React.memo(CountryLeagueFilter);
