/* eslint-disable no-shadow */
import { useFormik } from 'formik';
import React, { useMemo } from 'react';
import { PropTypes } from 'prop-types';
import { Grid, Typography, Tooltip } from '@mui/material';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
// import { useSelector } from 'react-redux';
import { getDateTime } from 'utils/dateFormatter';
import Button from 'components/molecules/Button/index';
import InputField from 'components/molecules/Input/InputField';
// import CurrencyPoundIcon from '@mui/icons-material/CurrencyPound';
import { useSelector } from 'react-redux';
import { depositLimit } from '../schema';

const renderButtonPair = ({
  setShowCheckbox,
  isSaveDisabled,
  isResetDisabled,
  handleCustomSubmit,
}) => (
  <Grid display="flex" alignItems="right" justifyContent="right">
    <Button
      variant="contained"
      className="btn btn-success ms-2 false"
      disabled={isSaveDisabled}
      onClick={handleCustomSubmit}
    >
      <CheckIcon className="mui-icon-button" />
    </Button>
    <Button
      variant="contained"
      className="btn btn-danger ms-2 false"
      disabled={isResetDisabled}
      onClick={() => {
        setShowCheckbox((showCheckbox) => ({
          ...showCheckbox,
          depositCheckbox: true,
        }));
        handleCustomSubmit('reset');
      }}
    >
      <CloseIcon className="mui-icon-button" />
    </Button>
  </Grid>
);

const DepositLimit = ({
  t,
  handleDepositLimitSubmit,
  setShowCheckbox,
  showCheckbox,
  userCurrencySymbol,
}) => {

  const { gamblingLimit } = useSelector((state) => state.sportbook.userProfile)

  const array = [
    {
      key: 'dailyDepositLimit',
      expiry: 'dailyDepositExpiry',
    },
    {
      key: 'monthlyDepositLimit',
      expiry: 'monthlyDepositExpiry',
    },
    {
      key: 'weeklyDepositLimit',
      expiry: 'weeklyDepositExpiry',
    },
  ];

  const userLimitObj = useMemo(() => {
    const returnedObj = {};
    gamblingLimit?.forEach((limitObj) => {
      const objFound = array.find(
        (limitType) => limitType.key === limitObj.key
      );

      if (objFound) {
        returnedObj[objFound.key] = limitObj.value;
        returnedObj[objFound.expiry] = limitObj.expireAt;
      }
    });
    return returnedObj;
  }, [gamblingLimit]);

  const { values, errors, validateField, handleChange, handleBlur, touched } =
    useFormik({
      enableReinitialize: true,
      initialValues: {
        dailyDepositLimit: userLimitObj?.dailyDepositLimit || '',
        weeklyDepositLimit: userLimitObj?.weeklyDepositLimit || '',
        monthlyDepositLimit: userLimitObj?.monthlyDepositLimit || '',
        dailyDepositReset: false,
        weeklyDepositReset: false,
        monthlyDepositReset: false,
      },
      validationSchema: depositLimit({ userLimit: userLimitObj, t }),
    });

  const handleCustomSubmit = (key, resetString) => {
    validateField(key);
    if (!errors[key]) {
      const limitId = gamblingLimit.find((limitObj) => limitObj.key === key)?.id;
      handleDepositLimitSubmit({
        limitId,
        value: resetString === 'reset' ? null : values[key],
        key,
      });
    }
  };

  const isDailyLimitDisabled =
    new Date(userLimitObj?.dailyDepositExpiry).getTime() > new Date().getTime();
  const isWeeklyLimitDisabled =
    new Date(userLimitObj?.weeklyDepositExpiry).getTime() >
    new Date().getTime();
  const isMonthlyLimitDisabled =
    new Date(userLimitObj?.monthlyDepositExpiry).getTime() >
    new Date().getTime();

  return (
    <>
      <Grid>
        <Typography variant="h6" mb={1}>
          {t('depositLimitTitle')}
        </Typography>
        <Typography mb={2}>{t('depositLimitInfo')}</Typography>
      </Grid>

      <Grid className="wagerSection">
        <Grid
          container
          display="flex"
          spacing={{ xs: '0', sm: '2' }}
          alignItems="center"
          marginBottom="10px"
          className="wagerInputs"
        >
          <Grid item xs={12} sm={3}>
            <Typography>Daily Limit</Typography>
          </Grid>
          <Grid item xs={12} sm={6} className="inputIcon">
            <Typography>{userCurrencySymbol}</Typography>
            <Tooltip
              title={
                userLimitObj?.dailyDepositExpiry && isDailyLimitDisabled ? (
                  <Typography className="d-block text-warning limitExpiry ">
                    {t('cannotBeEdited')}
                    {getDateTime(userLimitObj?.dailyDepositExpiry)}
                  </Typography>
                ) : null
              }
              placement="top"
            >
              <span>
                <InputField
                  // className="form-control shadow-none col-2"
                  name="dailyDepositLimit"
                  placeholder={t('enterAmount')}
                  value={values?.dailyDepositLimit}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isDailyLimitDisabled}
                />
              </span>
              {renderButtonPair({
                handleCustomSubmit: (resetString) =>
                  handleCustomSubmit('dailyDepositLimit', resetString),
                setShowCheckbox,
                isSaveDisabled:
                  !values?.dailyDepositLimit ||
                  values?.dailyDepositLimit ===
                  userLimitObj?.dailyDepositLimit ||
                  '',
                isResetDisabled:
                  !userLimitObj?.dailyDepositLimit ||
                  (showCheckbox?.depositCheckbox &&
                    !values?.dailyDepositReset) ||
                  isDailyLimitDisabled,
              })}
            </Tooltip>
            {userLimitObj?.dailyDepositExpiry && isDailyLimitDisabled && (
              <span className="limit-info">
                <InfoSharpIcon />
              </span>
            )}
            <div className="text-danger small">
              {touched.dailyDepositLimit && errors.dailyDepositLimit}
            </div>
          </Grid>
        </Grid>

        <Grid
          container
          display="flex"
          spacing={{ xs: '0', sm: '2' }}
          alignItems="center"
          marginBottom="10px"
          className="wagerInputs"
        >
          <Grid item xs={12} sm={3}>
            <Typography>Weekly Limit</Typography>
          </Grid>
          <Grid item xs={12} sm={6} className="inputIcon">
            <Typography>{userCurrencySymbol}</Typography>
            <Tooltip
              title={
                userLimitObj?.weeklyDepositExpiry && isWeeklyLimitDisabled ? (
                  <Typography className="d-block text-warning limitExpiry ">
                    {t('cannotBeEdited')}
                    {getDateTime(userLimitObj?.weeklyDepositExpiry)}
                  </Typography>
                ) : null
              }
              placement="top"
            >
              <span>
                <InputField
                  // className="form-control shadow-none col-2"
                  name="weeklyDepositLimit"
                  placeholder={t('enterAmount')}
                  value={values?.weeklyDepositLimit}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isWeeklyLimitDisabled}
                />
              </span>
              {renderButtonPair({
                handleCustomSubmit: (resetString) =>
                  handleCustomSubmit('weeklyDepositLimit', resetString),
                setShowCheckbox,
                isSaveDisabled:
                  !values?.weeklyDepositLimit ||
                  values?.weeklyDepositLimit ===
                  userLimitObj?.weeklyDepositLimit ||
                  '',
                isResetDisabled:
                  !userLimitObj?.weeklyDepositLimit ||
                  (showCheckbox?.depositCheckbox &&
                    !values?.weeklyDepositReset) ||
                  isWeeklyLimitDisabled,
              })}
            </Tooltip>
            {userLimitObj?.weeklyDepositExpiry && isWeeklyLimitDisabled && (
              <span className="limit-info">
                <InfoSharpIcon />
              </span>
            )}
            <div className="text-danger small">
              {touched.weeklyDepositLimit && errors.weeklyDepositLimit}
            </div>
          </Grid>
        </Grid>

        <Grid
          container
          display="flex"
          spacing={{ xs: '0', sm: '2' }}
          alignItems="center"
          marginBottom="10px"
          className="wagerInputs"
        >
          <Grid item xs={12} sm={3}>
            <Typography>Monthly Limit</Typography>
          </Grid>
          <Grid item xs={12} sm={6} className="inputIcon">
            <Typography>{userCurrencySymbol}</Typography>
            <Tooltip
              title={
                userLimitObj?.monthlyDepositExpiry && isMonthlyLimitDisabled ? (
                  <Typography className="d-block text-warning limitExpiry ">
                    {t('cannotBeEdited')}
                    {getDateTime(userLimitObj?.monthlyDepositExpiry)}
                  </Typography>
                ) : null
              }
              placement="top"
            >
              <span>
                <InputField
                  // className="form-control shadow-none col-2"
                  name="monthlyDepositLimit"
                  placeholder={t('enterAmount')}
                  value={values?.monthlyDepositLimit}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isMonthlyLimitDisabled}
                />
              </span>
              {renderButtonPair({
                handleCustomSubmit: (resetString) =>
                  handleCustomSubmit('monthlyDepositLimit', resetString),
                setShowCheckbox,
                isSaveDisabled:
                  !values?.monthlyDepositLimit ||
                  values?.monthlyDepositLimit ===
                  userLimitObj?.monthlyDepositLimit ||
                  '',
                isResetDisabled:
                  !userLimitObj?.monthlyDepositLimit ||
                  (showCheckbox?.depositCheckbox &&
                    !values?.monthlyDepositReset) ||
                  isMonthlyLimitDisabled,
              })}
            </Tooltip>
            {userLimitObj?.monthlyDepositExpiry && isMonthlyLimitDisabled && (
              <span className="limit-info">
                <InfoSharpIcon />
              </span>
            )}
            <div className="text-danger small">
              {touched.monthlyDepositLimit && errors.monthlyDepositLimit}
            </div>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
DepositLimit.propTypes = {
  t: PropTypes.func.isRequired,
  userDetails: PropTypes.shape({
    currencyCode: PropTypes.string,
    userLimit: PropTypes.shape({
      monthlyDepositUpdatedAt: PropTypes.string,
      monthlyDepositLimit: PropTypes.number,
      monthlyDepositUsedLimit: PropTypes.number,
      monthlyDepositExpiry: PropTypes.string,
      weeklyDepositUpdatedAt: PropTypes.string,
      weeklyDepositLimit: PropTypes.number,
      weeklyDepositUsedLimit: PropTypes.number,
      weeklyDepositExpiry: PropTypes.string,
      dailyDepositUpdatedAt: PropTypes.string,
      dailyDepositLimit: PropTypes.number,
      dailyDepositUsedLimit: PropTypes.number,
      dailyDepositExpiry: PropTypes.string,
    }),
  }).isRequired,
  handleDepositLimitSubmit: PropTypes.func.isRequired,
  showCheckbox: PropTypes.shape({
    wagerCheckbox: PropTypes.bool,
    lossCheckbox: PropTypes.bool,
    depositCheckbox: PropTypes.bool,
  }).isRequired,
  showInput: PropTypes.shape({
    wagerInput: PropTypes.bool,
    lossInput: PropTypes.bool,
    depositInput: PropTypes.bool,
  }).isRequired,
  setShowCheckbox: PropTypes.func.isRequired,
  userCurrencySymbol: PropTypes.string.isRequired,
  // setShowInput: PropTypes.func.isRequired,
};
export default DepositLimit;
