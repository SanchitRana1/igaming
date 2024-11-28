import React, { useEffect, useState } from 'react';
import { Typography, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ErrorMessage, Form, Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import InputField from 'components/molecules/Input/InputField';
import { currencyCodeList } from 'constants/currencyCodeList';
import Button from 'components/molecules/Button/index';
// import {
// 	withdrawAmountsRequest,
// 	withdrawNatellerAmountsRequest,
// 	withdrawCoinPaymentAmountsRequest,
// } from 'redux-thunk/thunk/withdrawAmount.thunk';
import { paymentProviderRequest } from 'redux-thunk/thunk/paymentProvider.thunk';

import { LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
// import * as Yup from 'yup';
import {
  withdrawAmountSchema,
  // withdrawAmountSkrillSchema,
  // withdrawSchema,
} from './schema';
import { withdrawStart } from '../../../redux-saga/redux/withdraw/index';

const WithdrawAmount = () => {
  const { t } = useTranslation();

  const dispatch = useDispatch();
  // const { user } = useSelector((state) => state.user);
  const currencies = useSelector((state) => state.gameSetting.allCurrencies);
  // const { withdrawLoading } = useSelector((state) => state.withdrawAmount);
  const {userInfo} = useSelector(state=> state?.sportbook?.userInfo)
  const { paymentProviderList } = useSelector((state) => state.paymentProvider);
  const { loading } = useSelector(state => state?.sportbook?.withdraw)
  const userCurrencySymbol =
    currencyCodeList[
    currencies?.find((currency) => currency.isDefault)?.code || 'USD'
    ];
  const [activeTab, setActiveTab] = useState('SKRILL');
  const providerIds = paymentProviderList?.paymentProviders?.find(
    (provider) => provider.name.EN.toUpperCase() === activeTab
  );

  useEffect(() => {
    setActiveTab(paymentProviderList?.paymentProviders?.[0]?.description?.EN);
  }, [paymentProviderList?.paymentProviders]);
  // const defaultWalletId = user?.user?.wallets?.find(
  // 	(data) => data?.isDefault === true
  // )?.id;

  // const handleTabChange = (event, newValue) => {
  //   setActiveTab(newValue);
  // };

  useEffect(() => {
    dispatch(
      paymentProviderRequest({
        payload: { withdrawAllowed: true },
      })
    );
  }, []);

  const handleAmountSubmit = ({ amount }, actions) => {
    if(amount > userInfo.Wallet.amount){ 
      actions.setFieldError('amount', 'Amount should be less than wallet balance')
    }
    else{
    dispatch(withdrawStart({
      payload: {
        withdrawalAmount: amount,
        withdrawalAddress: 'This is an example',
        fiatAmount: amount,
        currency: 'CAD',
      },
      callBack: actions.resetForm,
    })
    )
  }
  };

  const checkAmount = (val, prevAmount) => {
    if (`${val}`?.split('.')[1]?.length > 2) {
      return prevAmount;
    }
    return val;
  };
  let withdrawText;
  if (activeTab === 'SKRILL') {
    withdrawText = `${t('allChains')} ${t('withdraw')}`;
  } else if (activeTab === 'NETELLER') {
    withdrawText = `${t('neteller')} ${t('withdraw')}`;
  } else {
    withdrawText = `${t('coinPayment')} ${t('withdraw')}`;
  }

  return (
    <Grid className="profile-card-wrap">
      <div className="balance-tabs">
        <div
          className="notification_count"
          style={{ display: 'flex', justifyContent: 'space-between' }}
        >

          
          <Typography className="depositeTitle" variant="h6">
           <img src="/images/withdraw.png" height={60} width={150} alt="withdraw" />
          Interac®e-Transfer
          </Typography>
          {providerIds?.image && (
            <img
              src={providerIds?.image}
              alt=""
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '30px',
              }}
            />
          )}
        </div>

        <div style={{ fontSize: '13px', color: 'grey', marginTop: '10px' }}>Minimum : CA$ 5 | Maximum : CA$ 3,000</div>
        <Formik
          enableReinitialize
          initialValues={{ amount: 0, email: '' }}
          validationSchema={withdrawAmountSchema(t)
            // eslint-disable-next-line no-nested-ternary
            // activeTab === 'NETELLER'
            // ? withdrawAmountSchema(t)
            // : // eslint-disable-next-line no-nested-ternary
            // activeTab === 'SKRILL'
            // ? withdrawAmountSkrillSchema(t)
            // : activeTab === 'COINPAYMENT'
            // ? withdrawSchema(t)
            // : Yup.object().shape({})
          }
          onSubmit={(formData, actions) => {
            handleAmountSubmit(formData, actions)
          }
          }
        >
          {({ values, setFieldValue, handleSubmit, handleBlur, }) => (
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
                      className="color-red text-danger login-input  ms-2 d-flex"
                    />
                  </Grid>
                {/* {activeTab === 'NETELLER' ? (
                  <Grid
                    container
                    display="flex"
                    spacing={{ xs: '0', sm: '2' }}
                    alignItems="center"
                    marginBottom="10px"
                    className="wagerInputs"
                  >
                    <Grid item xs={12} sm={3}>
                      <Typography>{t('Email')}</Typography>
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      className="inputIcon"
                      spacing={2}
                    >
                      <Typography>@</Typography>
                      <InputField
                        labeltext={`${userCurrencySymbol}`}
                        name="email"
                        type="text"
                        placeholder={t('Enter Email')}
                        value={values.email}
                        onChange={(e) => {
                          setFieldValue('email', e.target.value);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        component="div"
                        name="email"
                        className="color-red text-danger login-input  ms-2 d-flex"
                      />
                    </Grid>
                  </Grid>
                ) : (
                  ''
                )}
                {activeTab === 'COINPAYMENT' ? (
                  <Grid
                    container
                    display="flex"
                    spacing={{ xs: '0', sm: '2' }}
                    alignItems="center"
                    marginBottom="10px"
                    className="wagerInputs"
                    justifyContent="start"
                  >
                    <Grid item xs={12} sm={3}>
                      <Typography>{t('currencyAddress')}</Typography>
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      sm={6}
                      className="inputIcon"
                      spacing={2}
                    >
                      <InputField
                        style={{ paddingLeft: '10px' }}
                        labeltext={`${userCurrencySymbol}`}
                        name="address"
                        type="text"
                        placeholder={t('Enter Wallet Address')}
                        value={values.address}
                        onChange={(e) => {
                          setFieldValue('address', e.target.value);
                        }}
                        onBlur={handleBlur}
                      />
                      <ErrorMessage
                        component="div"
                        name="address"
                        className="color-red text-danger login-input  ms-2 d-flex"
                      />
                    </Grid>
                  </Grid>
                ) : (
                  ''
                )} */}
                <Grid
                  xs={12}
                  sm={3} 
                  sx={{ display: 'flex', justifyContent: 'flex-end' }}
                >
                  <Button
                    disabled={loading}
                    type="submit"
                    className="btn btn-secondary"
                    onClick={handleSubmit}
                    buttonlabel={
                      loading ? (
                        <Loader variant={LOADER_HANDLER_TYPES.submit} />
                      ) : (
                        <span>{t('withdraw')}</span>
                      )
                    }
                  />
                </Grid>
              </Grid>
              <Typography className="tradeMark">®Trade-mark of Interac Corp. Used Under License.</Typography>

              </Grid>
            </Form>
          )}
        </Formik>
      </div>
    </Grid>
  );
};

export default React.memo(WithdrawAmount);
