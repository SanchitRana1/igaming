/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable radix */
/* eslint-disable react/no-array-index-key */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-props-no-spreading */
import React, { useCallback, useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Grid,
  IconButton,
  Pagination,
  PaginationItem,
  TextField,
  Typography
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import utcPlugin from "dayjs/plugin/utc";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import i18next from "i18next";

import { LOADER_HANDLER_TYPES } from "constants/index";
import Loader from "components/ui-kit/Loader/index";
import useStyle from "./Result.style";
import SportsSelect from "../../components/SportsSelect/index";
import CountrySelect from "../../components/CountrySelect/index";
import {
  getCountriesStart,
  getLeaguesStart,
  resetCountries,
} from "../../../redux-saga/redux/filters/index";
import {
  getResultStart,
} from "../../../redux-saga/redux/results/index";
import {
  compareInString,
  getName,
  getProviderTeamId,
  getTeamImage,
  getTeamName
} from "../../utils/common/functions";
import LocationFlag from "../../components/LocationFlag";
import TeamImg from "../../components/TeamImg";

const { flagsData } = await import("../../utils/common/flags");
dayjs.extend(utcPlugin);
const getEndDate = (endDate) => {
  if (!endDate) {
    return null
  }
  let endDateWithCurrentTime = "";
  if (dayjs(endDate).format("YYYY-MM-DD") === dayjs().format("YYYY-MM-DD")) {
    endDateWithCurrentTime = dayjs().utc().format();
  } else {
    endDateWithCurrentTime = dayjs(endDate).endOf("day").utc().format();
  }
  return endDateWithCurrentTime;
};
const getStartDate = (fromDate) => fromDate ? dayjs(fromDate).startOf("day").utc().format() : null;
const ResultNode = () => {
  const [selectedSport, setSelectedSport] = useState();
  const [country, setcountry] = useState("");
  const [isCountryOpen, setIsCountryOpen] = useState(false)
  const [isTournamentOpen, setIsTournamentOpen] = useState(false)
  const [tournament, setTournament] = useState();
  const [dateValue, setDateValue] = useState({
    startDate: null,
    endDate: null
  });

  const [calculatedStartDate, setCalculatedStartDate] = useState(null);

  const [calculatedEndDate, setCalculatedEndDate] = useState(null);
  const [page, setPage] = useState(1);
  const { t } = useTranslation();
  const classes = useStyle();
  const dispatch = useDispatch();
  const { results, loading, totalpage } = useSelector(
    (state) => state.sportbook?.results
  );
  const { language } = useSelector((state) => state.sportbook.languages);
  const countrySelector = useCallback(
    (state) => state.sportbook?.filters?.countries,
    []
  );

  const getAndSetDate = (startDateNew, endDateNew) => {
    const startDate = getStartDate(startDateNew);
    const endDate = getEndDate(endDateNew);
    setCalculatedStartDate(startDate);
    setCalculatedEndDate(endDate);
    return {
      startDate,
      endDate
    };
  };

  useEffect(() => {
    window.scrollTo(0, 0)
    dispatch(
      getResultStart({
        page: 1,
        limit: 9,
        isLive: false,
      }))
  }, [])

  useEffect(() => {
    if (selectedSport && selectedSport?.sportId) {
      setcountry("");
      dispatch(
        getCountriesStart({
          sportsId: selectedSport?.sportId
        })
      );
    }
  }, [dispatch, selectedSport]);


  const handleLocationSelection = (countryDetails) => {
    if (countryDetails) {
      setcountry(countryDetails);
      dispatch(
        getLeaguesStart({
          sportId: selectedSport?.sportId,
          countryId: countryDetails?.countryId,
          allLeagues: true
        })
      );
    } else {
      setcountry("");
    }
  };

  const submitFilters = (startDate1, endDate1) => {
    const { startDate, endDate } = getAndSetDate(startDate1 || null, endDate1 || null);
    setPage(1);
    dispatch(
      getResultStart({
        sportId: selectedSport?.sportId,
        page: 1,
        limit: 9,
        isLive: false,
        countryId: country?.countryId,
        fromDate: startDate,
        toDate: endDate,
        tournamentId: tournament?.tournamentId
      })
    );
  }

  const handleReset = () => {
    dispatch(resetCountries());
    setDateValue({
      startDate: null,
      endDate: null
    });
    setSelectedSport('')
    setcountry('')
    setTournament('')
    dispatch(
      getResultStart({
        page: 1,
        limit: 9,
        isLive: false,
      })
    );
  };

  const handlePageChange = (e, selectedPage) => {
    if (!compareInString(page, selectedPage)) {
      setPage(parseInt(selectedPage));
      dispatch(
        getResultStart({
          sportId: selectedSport?.sportId,
          page: parseInt(selectedPage),
          limit: 9,
          isLive: false,
          countryId: country?.countryId,
          fromDate: calculatedStartDate,
          toDate: calculatedEndDate,
          tournamentId: tournament?.tournamentId
        })
      );
    }
  };

  return (
    <>
      <Box className={classes.resultPageWrap}>
        <Grid className={classes.sportsAccordianHeading}>
          <img src="/images/sportsbook/yellow-chart.svg" alt="Events" />
          <Typography>{t("SUBHEADER.RESULTS")}</Typography>
        </Grid>
        {/* <-------------------------- sports filter starts-------------------------------------------------------> */}

        <Grid
          container
          className={classes.mybetfilterContainer}
          alignItems="center"
          rowGap="0.5rem"
          marginBottom="1rem"
        >
          <Grid className={classes.dataContainer}>
            <SportsSelect
              selectSport={setSelectedSport}
              selectedSport={selectedSport}
              style={classes.sportFilter}
              dontAutoSelectInitialSport
            />

            {/* <------------------------------------- sports filter ends------------------------------------------> */}
            {/* <-----------------------------Location filter starts-----------------------------------------------> */}

            <CountrySelect
              country={country}
              handleLocationSelection={handleLocationSelection}
              selectorFn={countrySelector}
              selectCountry={t("SPORTSEVENTS.SELECT_COUNTRY")}
              style={classes.sportFilter}
              setIsCountryOpen={setIsCountryOpen}
              isCountryOpen={isCountryOpen}
              setIsTournamentOpen={setIsTournamentOpen}
              isTournamentOpen={isTournamentOpen}
              resultFilter
            />
            {/* <-------------------------------- Location filter  ends -----------------------------------------------> */}

          </Grid>
          {/* <-------------------------------- Location filter  ends -----------------------------------------------> */}

          <Grid container className={classes.datefilterContainer}>
            <LocalizationProvider
              dateAdapter={AdapterDayjs}
              adapterLocale={i18next?.language || "en"}
            >
              <DesktopDatePicker
                inputFormat="DD/MM/YYYY"
                id="start-date"
                value={dateValue?.startDate}
                onChange={(newValue) => {
                  setDateValue((current) => ({
                    ...current,
                    startDate: newValue
                  }));
                }}
                renderInput={(params) => {
                  const { inputProps } = params;
                  inputProps.placeholder = t("TRANSACTIONS.FROM_DATE");

                  return (
                    <div className={classes.datewrap}>
                      {dateValue?.startDate && (
                        <p>{t("TRANSACTIONS.FROM_DATE_RESULT")}</p>
                      )}
                      <TextField {...params} sx={{
                        "& .MuiInputBase-input": {
                            color: "white", // Change text color
                          },
                        input: {
                          "&::placeholder": {
                            color: "white"
                          },
                        }
                      }} />
                    </div>
                  );
                }}
                disablePast={false}
                disableFuture
                maxDate={dateValue?.endDate}
              />

              <DesktopDatePicker
                inputFormat="DD/MM/YYYY"
                id="to-date"
                value={dateValue?.endDate}
                minDate={dateValue?.startDate || null}
                onChange={(newValue) => {
                  setDateValue((current) => ({
                    ...current,
                    endDate: newValue
                  }));
                }}
                renderInput={(params) => {
                  const { inputProps } = params;
                  inputProps.placeholder = t("TRANSACTIONS.TO_DATE");
                  return (
                    <div className={classes.datewrap}>
                      {dateValue?.endDate && (
                        <p>{t("TRANSACTIONS.TO_DATE_RESULT")}</p>
                      )}
                      <TextField 
                      sx={{
                        input: {
                          "&::placeholder": {
                            color: "white"
                          },
                          color: "white"
                        },
                        bgcolor: "primary.main", 
                        borderRadius: 1,
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'white',
                        },
                      }}
                       {...params}  />
                    </div>
                  );
                }}
                disablePast={false}
                disableFuture
              />
            </LocalizationProvider>

            <Button
              onClick={() => {
                // if (!dateValue.startDate || !dateValue.endDate) {
                //   toast.error(t("SB_HOME.SELECT_START_END_DATE"));
                //   return;
                // }

                submitFilters(dateValue.startDate, dateValue.endDate);
              }}
              variant="contained"
              className={`${classes.btnSecondaryDate}`}
            // disabled={!isFilterChanged}
            >
              {t("SUBHEADER.SHOW")}
            </Button>

            <Button
              item
              xs={6}
              onClick={() => handleReset("reset", 0)}
              variant="contained"
              className={classes.btnSecondaryDate}
            // disabled={!tournament}
            >
              {t("SUBHEADER.RESET")}
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* <---------------------------------- Result content starts ----------------------------------------------> */}
      <Grid className={classes.sportsAccordian}>
        {loading ? (
          <Grid textAlign="center">
            <Loader variant={LOADER_HANDLER_TYPES.content} />
          </Grid>
        ) : results?.length ? (
          <>
            <Accordion defaultExpanded>
              <AccordionSummary
                expandIcon={<ArrowDropDownIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
              >
                <Grid className={classes.sportsAccordianHeading}>
                  <LocationFlag
                    locationId={flagsData[getName(country?.countryName, "en")]}
                  />
                  <Typography>
                    {getName(tournament?.tournamentName, language) || getName(country?.countryName, "en")}
                  </Typography>
                </Grid>
              </AccordionSummary>

              <AccordionDetails>
                <Grid container spacing={2}>
                  {results?.map((result, index) => {
                    const resultFT = result?.matchScoreResult?.filter(
                      (res) => getName(res.type, "en") === "FT"
                    );
                    const resultP = result?.matchScoreResult?.filter(
                      (res) => getName(res.type, "en") === "P"
                    );
                    const resultsRemaining = result?.matchScoreResult?.filter(
                      (res) =>
                        getName(res.type, "en") !== "FT" &&
                        getName(res.type, "en") !== "P"
                    );

                    let winStatus;
                    if (resultFT?.length) {
                      const score = resultFT?.[0]?.score.split(":");
                      if (parseFloat(score[0]) > parseFloat(score[1])) {
                        winStatus = 1;
                      }
                      if (parseFloat(score[0]) < parseFloat(score[1])) {
                        winStatus = 2;
                      }
                      if (score[0] === score[1]) winStatus = 3;
                    }

                    return (
                      <Grid item xs={12} sm={12} lg={6} xl={6} key={index}>
                        <Grid className={classes.sportsCardWrapResult}>
                          {/* <----------------------first card starts--------------------------------------------------> */}

                          <Grid className={classes.sportsCardHeader}>
                            {" "}
                            <LocationFlag
                              locationId={
                                flagsData[
                                getName(result?.country?.countryName, "en")
                                ]
                              }
                            />
                            <Typography>
                              {getName(result?.country?.countryName, language)}
                            </Typography>
                            <span>
                              <img
                                src="/images/sportsbook/match-right-arrow.svg"
                                alt="Arrow"
                              />
                            </span>
                            <Typography>
                              {getName(
                                result?.tournament?.tournamentName,
                                language
                              )}
                            </Typography>
                          </Grid>

                          <Grid className={classes.resultDateTime}>
                            <Grid container>
                              <Typography>
                                {dayjs(result?.matchDate).format("DD/MM/YYYY")}
                                ,&nbsp;
                              </Typography>
                              <Typography>
                                {dayjs(result?.matchDate).format("HH:mm")}
                              </Typography>
                            </Grid>
                            <Typography>
                              {result?.matchScoreResult?.length ? (
                                <Grid className={classes.typeContainer}>
                                  {!!resultsRemaining?.length &&
                                    resultsRemaining?.map(({ type }, i) => (
                                      <Grid
                                        className={classes.teamScore}
                                        key={i}
                                      >
                                        <Typography>
                                          {getName(type, language)}
                                        </Typography>
                                      </Grid>
                                    ))}

                                  {!!resultP?.length &&
                                    resultP?.map(({ type }, i) => (
                                      <Grid
                                        className={`${classes.teamScore} ${classes.teamScorePresent}`}
                                        key={i}
                                      >
                                        <Typography>
                                          {getName(type, language)}
                                        </Typography>
                                      </Grid>
                                    ))}

                                  {!!resultFT?.length &&
                                    resultFT?.map(({ type }, i) => (
                                      <Grid
                                        className={`${classes.teamScore} ${classes.teamScoreFinal}`}
                                        key={i}
                                      >
                                        <Typography>
                                          {getName(type, language)}
                                        </Typography>
                                      </Grid>
                                    ))}
                                </Grid>
                              ) : null}
                            </Typography>
                          </Grid>

                          <Grid className={classes.teamName}>
                            <Grid className={classes.teamLeft}>
                              <TeamImg
                                id={getProviderTeamId(
                                  result?.teams,
                                  "home",
                                  language
                                )}
                                imageUrl={getTeamImage(result?.teams, "home")}
                              />
                              <Typography>
                                {getTeamName(result?.teams, "home", language)}
                              </Typography>
                            </Grid>

                            <Grid className={classes.resultScoreWrap}>
                              {result?.matchScoreResult?.length ? (
                                <>
                                  {!!resultsRemaining?.length &&
                                    resultsRemaining?.map(({ score }, i) => (
                                      <Grid
                                        className={classes.teamScore}
                                        key={i}
                                      >
                                        <Typography>
                                          {score?.split(":")?.[0]}
                                        </Typography>
                                      </Grid>
                                    ))}

                                  {!!resultP?.length &&
                                    resultP?.map(({ score }, i) => (
                                      <Grid
                                        className={`${classes.teamScore} ${classes.teamScorePresent}`}
                                        key={i}
                                      >
                                        <Typography>
                                          {score?.split(":")?.[0]}
                                        </Typography>
                                      </Grid>
                                    ))}

                                  {!!resultFT?.length &&
                                    resultFT?.map(({ score }, i) => (
                                      <Grid
                                        className={`${classes.teamScore} ${classes.teamScoreFinal}`}
                                        key={i}
                                      >
                                        <Typography>
                                          {score?.split(":")?.[0]}
                                        </Typography>
                                      </Grid>
                                    ))}
                                </>
                              ) : (
                                <Grid
                                  minHeight="100%"
                                  minWidth="100%"
                                  width="100%"
                                  color="#FFD200"
                                >
                                  <Typography fontSize="14px">
                                    {getName(result?.status, language)}
                                  </Typography>
                                </Grid>
                              )}
                            </Grid>
                          </Grid>

                          <Grid className={classes.teamName}>
                            <Grid className={classes.teamLeft}>
                              <TeamImg
                                id={getProviderTeamId(
                                  result?.teams,
                                  "away",
                                  language
                                )}
                                imageUrl={getTeamImage(result?.teams, "away")}
                              />
                              <Typography>
                                {getTeamName(result?.teams, "away", language)}
                              </Typography>
                            </Grid>
                            <Grid className={classes.resultScoreWrap}>
                              <>
                                {!!resultsRemaining?.length &&
                                  resultsRemaining?.map(({ score }, i) => (
                                    <Grid
                                      className={classes.teamScore}
                                      key={i}
                                    >
                                      <Typography>
                                        {score?.split(":")?.[1]}
                                      </Typography>
                                    </Grid>
                                  ))}

                                {!!resultP?.length &&
                                  resultP?.map(({ score }, i) => (
                                    <Grid
                                      className={`${classes.teamScore} ${classes.teamScorePresent}`}
                                      key={i}
                                    >
                                      <Typography>
                                        {score?.split(":")?.[0]}
                                      </Typography>
                                    </Grid>
                                  ))}

                                {!!resultFT?.length &&
                                  resultFT?.map(({ score }, i) => (
                                    <Grid
                                      className={`${classes.teamScore} ${classes.teamScoreFinal}`}
                                      key={i}
                                    >
                                      <Typography>
                                        {score?.split(":")?.[1]}
                                      </Typography>
                                    </Grid>
                                  ))}
                              </>
                            </Grid>
                          </Grid>

                          <Grid className={classes.sportsMarketWrap}>
                            <Grid className={classes.sportsOddsWrap}>
                              <Button
                                variant="contained"
                                className={
                                  winStatus === 1
                                    ? classes.btnSuccess
                                    : classes.btnPrimary
                                }
                              >
                                <Typography>
                                  {getTeamName(result?.teams, "home", language)}
                                </Typography>
                              </Button>
                              <Button
                                variant="contained"
                                className={
                                  winStatus === 3
                                    ? classes.btnSuccess
                                    : classes.btnPrimary
                                }
                              >
                                <Typography>{t("SB_HOME.TIE")}</Typography>
                              </Button>
                              <Button
                                variant="contained"
                                className={
                                  winStatus === 2
                                    ? classes.btnSuccess
                                    : classes.btnPrimary
                                }
                              >
                                <Typography>
                                  {getTeamName(result?.teams, "away", language)}
                                </Typography>
                              </Button>
                            </Grid>
                          </Grid>
                          {/* <----------------------first card ends---------------------------------------------------> */}
                        </Grid>
                      </Grid>
                    );
                  })}
                </Grid>
              </AccordionDetails>
            </Accordion>
            {parseInt(totalpage) > 1 && (
              <Pagination
                page={page}
                boundaryCount={1}
                siblingCount={0}
                onChange={handlePageChange}
                count={parseInt(totalpage)}
                renderItem={(item) => (
                  <PaginationItem
                    components={{
                      next: () => (
                        <IconButton
                          disableRipple
                          className={classes.paginationIconWrap}
                        >
                          <ArrowRightIcon />
                        </IconButton>
                      ),
                      previous: () => (
                        <IconButton
                          disableRipple
                          className={classes.paginationIconWrap}
                        >
                          <ArrowLeftIcon />
                        </IconButton>
                      )
                    }}
                    {...item}
                  />
                )}
              />
            )}
          </>
        ) : (
          <Grid textAlign="center">
            <Typography style={{ color: '#fff' }}>{t("SPORTSEVENTS.NO_RESULTS")}</Typography>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default ResultNode;
