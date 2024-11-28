import React, { useCallback } from "react";

import { Button, Grid, Tab, Tabs, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import { toast } from "react-hot-toast";
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { isMobile } from "react-device-detect";

const DataAndDateFilter = ({
  DateTimeFilter,
  dateValue,
  handleClick,
  selectedTime,
  setDateValue,
  handleDateFilter,
  fromDateLimitProp,
  endDateLimitProp,
  btnPrimaryActiveOnFilter,
  classes,
  isdatacontainer,
  filterButton,
  isdisabled,
  setSelectedTime
}) => {
  const { t, i18n } = useTranslation();
  const fromDateLimit = {
    ...fromDateLimitProp
  };
  const endDateLimit = {
    ...endDateLimitProp
  };
  const getSportButtonClass = useCallback(
    (dateTime) => {
      if (selectedTime === dateTime) {
        return btnPrimaryActiveOnFilter;
      }
      return classes.btnPrimaryDate;
    },
    [classes, selectedTime]
  );

  return (
    <>
      {DateTimeFilter?.length && (isMobile || isdatacontainer) && (
        <Grid className={classes.dataContainer}>
          <Tabs
            variant="scrollable"
            scrollButtons="auto"
            aria-label="scrollable auto tabs example"
          >
            {DateTimeFilter?.map((item, index) => (
                <Tab
                  label={t(Object.values(item)[0])}
                  key={index}
                  onClick={() => handleClick(Object.values(item)[0], index)}
                  variant="contained"
                  className={getSportButtonClass(index)}
                />
              ))}
          </Tabs>
        </Grid>
      )}
      {(isMobile || isdatacontainer) && (
        <Grid container className={classes.datefilterContainer}>
          <LocalizationProvider
            dateAdapter={AdapterDayjs}
            adapterLocale={i18n?.language || "en"}
          >
            <Grid container className="datePickers">
            <Grid item xs={6} lg={4} xl={5}>
              <DesktopDatePicker
                inputFormat="DD MMMM YYYY"
                id="start-date"
                disablePast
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
                        <TextField {...params} />
                      </div>
                  );
                }}
                {...fromDateLimit}
              />
            </Grid>

            <Grid item xs={6} lg={4} xl={5}>
              <DesktopDatePicker
                inputFormat="DD MMMM YYYY"
                id="to-date"
                disablePast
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
                        <TextField {...params} />
                      </div>
                  );
                }}
                {...endDateLimit}
              />
            </Grid>
            </Grid>
          </LocalizationProvider>
          <Grid item xs={6} lg={2} xl={2}>
            <Button
              onClick={() => {
                if (!dateValue.startDate || !dateValue.endDate) {
                  toast.error(t("SB_HOME.SELECT_START_END_DATE"));
                  return;
                }
                setSelectedTime && setSelectedTime(0);

                handleDateFilter(dateValue.startDate, dateValue.endDate);
              }}
              variant="contained"
              className={`${classes.btnSecondaryDate}`}
              disabled={isdisabled}
            >
              {t("SUBHEADER.SHOW")}
            </Button>
          </Grid>
          <Grid item xs={6} lg={2} xl={2}>
            <Button
              item
              xs={6}
              onClick={() => handleClick("reset", 0)}
              variant="contained"
              className={classes.btnSecondaryDate}
              disabled={isdisabled}
            >
              {t("SUBHEADER.RESET")}
            </Button>
          </Grid>
        </Grid>
      )}

      {DateTimeFilter?.length &&
        !isMobile &&
        !isdatacontainer &&
        DateTimeFilter?.map((item, index) => (
            <Grid item xs={2} key={index}>
              <Button
                onClick={() => handleClick(Object.values(item)[0], index)}
                variant="contained"
                className={getSportButtonClass(index)}
              >
                {t(Object.values(item)[0])}
              </Button>
            </Grid>
          ))}
      {!isMobile && !isdatacontainer && (
        <LocalizationProvider
          dateAdapter={AdapterDayjs}
          adapterLocale={i18n?.language || "en"}
        >
          <DesktopDatePicker
            inputFormat="DD/MM/YYYY"
            id="start-date"
            disablePast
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
                    <TextField {...params} />
                  </div>
              );
            }}
            {...fromDateLimit}
          />

          <DesktopDatePicker
            inputFormat="DD/MM/YYYY"
            id="to-date"
            disablePast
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
                    <TextField {...params} />
                  </div>
              );
            }}
            {...endDateLimit}
          />
        </LocalizationProvider>
      )}
      {!isMobile && !isdatacontainer && (
        <Button
          onClick={() => {
            if (!dateValue.startDate || !dateValue.endDate) {
              toast.error(t("SB_HOME.SELECT_START_END_DATE"));
              return;
            }
            getSportButtonClass(0);
            handleDateFilter(dateValue.startDate, dateValue.endDate);
          }}
          variant="contained"
          className={`${classes.btnSecondaryDate}`}
        >
          {t("SUBHEADER.SHOW")}
        </Button>
      )}
      {!isMobile && !isdatacontainer && (
        <Button
          onClick={() => handleClick("reset", 0)}
          variant="contained"
          className={classes.btnSecondaryDate}
        >
          {t("SUBHEADER.RESET")}
        </Button>
      )}
    </>
  );
};

export default DataAndDateFilter;
