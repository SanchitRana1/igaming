import React, { useMemo, useState } from "react";

import {
  Accordion,
  //  AccordionDetails,
  AccordionSummary,
  Button,
  Grid,
  Skeleton,
  Tab,
  Tabs,
  Typography
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useTranslation } from "react-i18next";

import useStyles from "./CountryLeaguesMobile.style.js";
import {
  getCountriesStart,
  getTopLeaguesStart
} from "../../../redux-saga/redux/filters/index.js";
import { getName } from "../../utils/common/functions.js";
import League from "./League/index.js";
import LocationFlag from "../LocationFlag/index.js";
import { flagsData } from "../../utils/common/flags.js";
import Filters from "../SportsTabList/Filters.js";
import { alphabets } from "../../utils/common/constants.js";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes.js";

const CountryLeagueMobileFilter = () => {
  const navigate = useNavigate();
  const [selectedSportId, setSelectedSportId] = useState("");
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const sports = useSelector((state) => state.sportbook.filters.localSports);
  const { language } = useSelector((state) => state.sportbook.languages);
  const loading = useSelector((state) => state.sportbook.filters.loading);
  const { topleagues, topLeaguesLoading } = useSelector(
    (state) => state.sportbook.filters
  );
  //  const { leagues, leaguesLoading } = useSelector(
  //    (state) => state.sportbook.filters
  //  );
  const { countries, isCountryLoading } = useSelector(
    (state) => state.sportbook.filters
  );
  const selectedLangAlphabets = useMemo(
    () => alphabets?.[language || "en"],
    [language]
  );

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  //   const countryId = searchParams.get("countryId");
  const leagueId = searchParams.get("leagueId");
  const classes = useStyles();
  const [tabValue, setTabValue] = useState(0);
  const [activeLetter, setActiveLetter] = useState("");
  const handleTabChange = (event, val) => {
    setTabValue(val);
  };

  const onCountryClick = (country) => () => {
    document.body.style.overflow = "";
    navigate(
      `${SPORTBOOK_ROUTES.HOME +
      selectedSportId 
      }?countryId=${ 
      country?.countryId}`
    );
    document.body.style.overflow = "";
  };
  const setletterCountries = (name) => () => {
    setActiveLetter(name);
    dispatch(
      getCountriesStart({
        sportsId: selectedSportId,
        search: name
      })
    );
  };

  const handleSportClick = (sportId) => {
    setSelectedSportId(sportId);
    dispatch(
      getCountriesStart({
        sportsId: sportId,
        search: selectedLangAlphabets?.[0]
      })
    );
    setActiveLetter(selectedLangAlphabets?.[0]);
  };
  return (
    <Grid className={classes?.countryLeagueContainer}>
      <Tabs
        value={tabValue}
        onChange={handleTabChange}
        aria-label="basic tabs example"
        className={classes.tabContainer}
      >
        <Tab
          label={t("SB_HOME.BEST_TOURNAMENTS")}
          value={1}
          icon={
            <img
              src={`/images/sportsbook/${tabValue !== 1 ? "bestTournament.png" : "bestTournamentActive.png"}`}
              alt="best tournament"
            />
          }
          iconPosition="start"
          className={`${classes.tab}${tabValue !== 1 ? "" : " active"}`}
          onClick={() => {
            if (tabValue !== 1) {
              dispatch(getTopLeaguesStart());
              document.body.style.overflow = "hidden";
            } else {
              setTabValue(0);
              document.body.style.overflow = "";
            }
          }}
        />      
      <Tab
          label={t("SB_HOME.BY_COUNTRY")}
          value={2}
          icon={
            <img
              src={`/images/sportsbook/${tabValue !== 2 ? "byCountry.png" : "byCountryActive.png"}`}
              alt="best tournament"
            />
          }
          iconPosition="start"
          className={`${classes.tab}${tabValue !== 2 ? "" : " active"}`}
          onClick={() => {
            if (tabValue !== 2) {
              setActiveLetter(alphabets?.[0]);
              handleSportClick(sports?.[0]?.sportId);
              document.body.style.overflow = "hidden";
            } else {
              setTabValue(0);
              document.body.style.overflow = "";
            }
          }}
        />

<Tab
          label="Search Country"
          value={2}
          icon={
            <img
              src="/images/search-icon.svg"
              alt="country list"
            />
          }
          iconPosition="start"
          className={`${classes.tab}${tabValue !== 2 ? "" : " active"}`}
          onClick={() => {
            navigate(
              `${SPORTBOOK_ROUTES.HOME +sports?.[0]?.sportId}`)
          }}
        />
      </Tabs>

      {tabValue === 1 && (
        <Grid className={classes?.selectedTabData}>
          <Grid className={classes.leaguesList}>
            {topleagues?.map(
              ({
                sportId,
                tournamentId,
                countryId,
                tournamentName,
                Country,
                imageUrl
              }) => (
                  <League
                    key={tournamentId}
                    tournamentId={tournamentId}
                    countryId={countryId}
                    tournamentName={tournamentName}
                    Country={Country}
                    leagueId={leagueId}
                    sportId={sportId}
                    imageUrl={imageUrl}
                    setTabValue={setTabValue}
                  />
                )
            )}
            {!topleagues?.length && !topLeaguesLoading && (
              <Grid padding="1rem">{t("SB_HOME.LEAGUES_UNAVAILABLE")}</Grid>
            )}
            {topLeaguesLoading &&
              Array.from({ length: 3 })?.map((data, i) => <Skeleton key={i} />)}
          </Grid>
        </Grid>
      )}

      {tabValue === 2 && (
        <Grid className={classes?.selectedTabData}>
          <Filters
            handleSportClick={handleSportClick}
            loading={loading}
            sports={sports}
            selectedSportId={selectedSportId}
          />
          <Grid className={classes.byCountryContainer}>
            <Grid container>
              {selectedLangAlphabets?.map((alphabet) => (
                  <Button
                    key={alphabet}
                    onClick={setletterCountries(alphabet)}
                    className={activeLetter === alphabet ? " active " : ""}
                  >
                    {alphabet}
                  </Button>
                ))}
            </Grid>
            <Grid className={classes?.countryList}>
              {isCountryLoading &&
                Array.from({ length: 5 })?.map((data, i) => (
                  <Skeleton key={i} />
                ))}
              {!isCountryLoading &&
                countries?.map((country, i) => {
                  const countryName = country?.countryName;
                  const countryNameEn = getName(countryName, "en");
                  return (
                    <Accordion
                      key={countryNameEn + i}
                      onChange={onCountryClick(country)}
                      expanded={false}
                    >
                      <AccordionSummary
                        expandIcon={<ArrowDropDownIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                      >
                        <LocationFlag
                          locationId={flagsData[getName(countryName, "en")]}
                        />{" "}
                        <Typography>
                          {getName(countryName, language)}
                        </Typography>
                      </AccordionSummary>
                    </Accordion>
                  );
                })}
              {!isCountryLoading && !countries?.length && (
                <Grid padding="1rem" textAlign="center">
                  {t("SB_HOME.COUNTRY__UNAVAILABLE")}
                </Grid>
              )}
            </Grid>
          </Grid>
        </Grid>
      )}
    </Grid>
  );
}

export default CountryLeagueMobileFilter;
