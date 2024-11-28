import React, { useEffect, useMemo } from 'react';
import { Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ErrorMessage, Form, Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import InputField from 'components/molecules/Input/InputField';
import { currencyCodeList } from 'constants/currencyCodeList';
import Button from 'components/molecules/Button/index';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import { depositSchema } from './schema';
import { depositStart, getPymentResponseStart } from '../../../redux-saga/redux/deposit/index';

const Deposit = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const currencies = useSelector((state) => state.gameSetting.allCurrencies);
  const { depositData, loading } = useSelector(state => state?.sportbook?.deposit)
  const { gamblingLimit } = useSelector((state) => state.sportbook.userProfile)
  const userCurrencySymbol =
    currencyCodeList[
    currencies?.find((currency) => currency.isDefault)?.code || 'USD'
    ];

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
  
  // eslint-disable-next-line no-unused-vars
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

  useEffect(() => {
    if (depositData) {
      dispatch(getPymentResponseStart({
        token: depositData?.token,
        transaction: depositData?.data?.transaction_id
      }))
    }
  }, [depositData])

  const handleDepositSubmit = ({ amount }, actions) => {
    // if (userLimitObj?.dailyDepositLimit && amount > Number(userLimitObj?.dailyDepositLimit)) {
    //   actions.setFieldError('amount', "You have reached your daily deposit limit")
    // }
    // else if (userLimitObj?.weeklyDepositLimit && amount > Number(userLimitObj?.weeklyDepositLimit)) {
    //   actions.setFieldError('amount', "You have reached your weekly deposit limit")
    // }
    // else if (userLimitObj?.monthlyDepositLimit && amount > Number(userLimitObj?.monthlyDepositLimit)) {
    //   actions.setFieldError('amount', "You have reached your monthly deposit limit")
    // }
    // else {
      dispatch(
        depositStart({
          payload: {
            amount,
          },
          callBack: actions.resetForm,
        })
      );
    // }
  };

  const checkAmount = (val, prevAmount) => {
    if (/^0[0-9]/.test(val)) {
      return prevAmount; // Reject if it starts with a leading zero
    }

    // Check for decimal places
    if (`${val}`?.split('.')[1]?.length > 2) {
      return prevAmount; // Reject if there are more than 2 decimal places
    }

    return val;
  };
  return (
    <Grid className="profile-card-wrap">

      <Grid>
        <Typography className="depositeTitle" variant="h6" mb={1}>
       <img height={60} width={60} src="/images/Interact.png" alt="deposite" />
Interac®
        </Typography>


      </Grid>
      <div style={{ fontSize: '13px', color: 'grey' }}>Deposits through Interac are only intended for personal use. You must use a bank account in your personal name. Attempting to deposit through another bank account not in your name can lead to Interac deposits being revoked.</div>
      <div style={{ fontSize: '13px', color: 'grey', marginTop: '10px' }}>Minimum : CA$ 5 | Maximum : CA$ 3,000</div>
      <Formik
        enableReinitialize
        initialValues={{ amount: 0 }}
        validationSchema={depositSchema(t)}
        onSubmit={(formData, actions) => handleDepositSubmit(formData, actions)}
      >
        {({ values, setFieldValue, handleSubmit, handleBlur }) => (
          <Form autoComplete="off">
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
                  <Typography>{t('amount')}</Typography>
                </Grid>
                <Grid item xs={12} sm={6} className="inputIcon" spacing={2}>
                  <Typography>{userCurrencySymbol}</Typography>
                  <InputField
                    labeltext={`${userCurrencySymbol}`}
                    name="amount"
                    type="number"
                    placeholder={t('enterAmount')}
                    value={values.amount}
                    onChange={(e) => {
                      setFieldValue(
                        'amount',
                        checkAmount(e.target.value, values.amount)
                      );
                    }}
                    onBlur={handleBlur}
                  />
                  <ErrorMessage
                    component="div"
                    name="amount"
                    className="color-red text-danger login-input ms-2 d-flex"
                    style={{ fontSize: '14px' }}
                  />
                </Grid>
                <Grid
                  xs={12}
                  sm={3}
                  sx={{ display: 'flex', justifyContent: 'flex-end' }}
                >
                  <Button
                    disabled={loading}
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleSubmit}
                  >
                    {loading ? (
                      <Loader variant={LOADER_HANDLER_TYPES.submit} />
                    ) : (
                      t('deposit')
                    )}
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>
    </Grid>
  );
};

export default React.memo(Deposit);
