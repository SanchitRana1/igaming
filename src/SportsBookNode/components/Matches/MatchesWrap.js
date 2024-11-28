import React, { Suspense, useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import dayjs from "dayjs";
import utcPlugin from "dayjs/plugin/utc";
import { useLocation, useParams } from "react-router-dom";
import { Grid } from "@mui/material";

import useStyle from "./matches.style";
import Filters from "../SportsTabList/Filters";
import MatchesContainer from "./MatchesContainer";
import { DateTimeFilter } from "../../utils/common/constants";
import { SPORTBOOK_ROUTES } from "../../utils/common/routes";
import { setFavouriteSportId } from "../../../redux-saga/redux/filters/index";

dayjs.extend(utcPlugin);
const getStartDate = (fromDate = dayjs()) => {
  if (!fromDate) fromDate = dayjs();
  let fromDateWithCurrentTime = "";
  if (dayjs(fromDate).format("YYYY-MM-DD") === dayjs().format("YYYY-MM-DD")) {
    fromDateWithCurrentTime = dayjs().utc().format();
  } else {
    fromDateWithCurrentTime = dayjs(fromDate).startOf("day").utc().format();
  }
  return fromDateWithCurrentTime;
};
const getEndDate = (endDate) => dayjs(endDate).endOf("day").utc().format();
const DataAndDateFilter = React.lazy(
  () => import("../DataAndDateFilter")
);
const MatchesWrap = ({
  selectorFn,
  matchType,
  fetchMatches,
  selectedSportIdFav
}) => {
  const params = useParams();
  const sportId = params?.sportId;
  const location = useLocation();
  const classes = useStyle();
  const [selectedSportId, setSelectedSportId] = useState("");
  const isSchedule = sportId === "schedule";
  const [page, setPage] = useState(1);
  const [selectedTime, setSelectedTime] = useState(0);
  const [dateValue, setDateValue] = useState({
    startDate: isSchedule ? dayjs() : null,
    endDate: isSchedule ? dayjs() : null
  });
  const searchParams = new URLSearchParams(location.search);
  const selectedCountryId = searchParams.get("countryId");
  const selectedLeagueId = searchParams.get("leagueId");
  const { search,FavouritSportId } = useSelector((state) => state?.sportbook?.filters);
  const sports = useSelector((state) => state.sportbook.filters.localSports);
  const loading = useSelector((state) => state.sportbook.filters.loading);
  const isSearch = searchParams.get("search");
  const searchEnable = isSearch ? parseInt(isSearch) === 1 : false;
  const [calculatedStartDate, setCalculatedStartDate] = useState(null);
  const [calculatedEndDate, setCalculatedEndDate] = useState(null);
  const dispatch = useDispatch()
  const isHomeOrLiveOrSchedule =
    sportId === "home" || sportId === "live" || sportId === "schedule";

  const isHomeOrLiveOrScheduleOrFav =
    sportId === "home" ||
    sportId === "live" ||
    sportId === "schedule" ||
    location.pathname === SPORTBOOK_ROUTES.FAVOURITES;

  const handleClick = (hour, index) => {
    let hourParam;

    setSelectedTime(index);
    if (hour !== "reset" && index !== 0) {
      setDateValue({
        startDate: null,
        endDate: null
      });
      hourParam = [parseInt(hour.split("h")[0]), "hour"];
      const startDate = dayjs();
      const endDate = dayjs(startDate)
        .add(hourParam[0], hourParam[1])
        .utc()
        .format();
      handleDateFilter(startDate, endDate, true);
    } else {
      setDateValue({
        startDate: dayjs(),
        endDate: dayjs()
      });
      handleDateFilter(dayjs(), dayjs(), false);
    }
  };

  const handleDateFilter = (startDate, endDate, hour) => {
    const startDateNew = startDate && getStartDate(startDate);
    const endDateNew = endDate && (hour ? endDate : getEndDate(endDate));
    setPage(1);
    setCalculatedStartDate(startDateNew);
    setCalculatedEndDate(endDateNew);
    fetchMatches({
      page: 1,
      matchType,
      startDate: startDateNew,
      endDate: endDateNew,
      selectedSportId,
      FavouritSportId
    });
  };

  const handleSportClick = (sportId) => {
    const startDate = isSchedule ? getStartDate(dayjs()) : null;
    const endDate = isSchedule ? getEndDate(dayjs()) : null;
    setSelectedTime(0);
    setSelectedSportId(sportId);
    setCalculatedStartDate(startDate);
    setCalculatedEndDate(endDate);
    setPage(1);
    setDateValue({
      startDate: isSchedule ? dayjs() : null,
      endDate: isSchedule ? dayjs() : null
    });
    fetchMatches({
      page: 1,
      matchType,
      startDate,
      endDate,
      selectedSportId: sportId,
      search,
      FavouritSportId
    });
  };

  const paginationHandler = (event, page) => {
    setPage(page);
    fetchMatches({
      page,
      matchType,
      startDate: calculatedStartDate,
      endDate: calculatedEndDate,
      selectedSportId,
      search,
      countryId: selectedCountryId || null,
      leagueId: selectedLeagueId || null,
      FavouritSportId
    });
  };

  useEffect(() => {

    if (sports?.length && isHomeOrLiveOrSchedule) {
      handleSportClick(sports?.[0]?.sportId);
    } else if (
      sports?.length &&
      sportId &&
      location.pathname !== SPORTBOOK_ROUTES.FAVOURITES
    ) {
      const startDate = null;
      const endDate = null;
      fetchMatches({
        page: 1,
        matchType,
        startDate,
        endDate,
        search,
        countryId: selectedCountryId || null,
        leagueId: selectedLeagueId || null,
        FavouritSportId
      });
      setPage(1);
      setCalculatedStartDate(startDate);
      setCalculatedEndDate(endDate);
      setDateValue({
        startDate: null,
        endDate: null
      });
      setSelectedSportId(null);
    }
  }, [sports, sportId, search, selectedCountryId, selectedLeagueId]);

  useEffect(() => {
    if (selectedSportIdFav) 
    {      handleSportClick(selectedSportIdFav);

      dispatch(setFavouriteSportId({FavouritSportId:selectedSportIdFav}))
    }      
  }, [selectedSportIdFav]);

  return (
    // eslint-disable-next-line react/jsx-filename-extension
    <>
      {isHomeOrLiveOrSchedule && !searchEnable && (
        <Filters
          handleSportClick={handleSportClick}
          loading={loading}
          sports={sports}
          selectedSportId={selectedSportId}
          matchType={matchType}
          setPage={setPage}
          setDateValue={setDateValue}
          key={sportId}
        />
      )}

      {sportId === "schedule" && (
        <Grid container className={classes.mybetfilterContainer}>
          <Suspense>
            <DataAndDateFilter
              selectedSportId={selectedSportId}
              DateTimeFilter={DateTimeFilter}
              page={page}
              setPage={setPage}
              handleClick={handleClick}
              dateValue={dateValue}
              setDateValue={setDateValue}
              selectedTime={selectedTime}
              handleDateFilter={handleDateFilter}
              setSelectedTime={setSelectedTime}
              btnPrimaryActiveOnFilter={classes.btnPrimaryActiveDate}
              fromDateLimitProp={{
                disablePast: true,
                disableFuture: false,
                maxDate: dateValue?.endDate || null
              }}
              endDateLimitProp={{
                disablePast: true,
                disableFuture: false,
                minDate: dateValue?.startDate || null
              }}
              classes={classes}
              isdatacontainer
            />
          </Suspense>
        </Grid>
      )}

      <MatchesContainer
        selectedSportId={
          isHomeOrLiveOrScheduleOrFav ? selectedSportId : sportId
        }
        paginationHandler={paginationHandler}
        page={page}
        selectorFn={selectorFn}
        matchType={matchType}
      />
    </>
  );
};

export default React.memo(MatchesWrap);
