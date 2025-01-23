import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import notify from '../../../../../helpers/notify.helpers';
import { setKycData, addKycIdStart } from '../../../../../redux-saga/kyc/kyc.redux';
import { CHECK_IN_FLOW_NAME } from '../../../../../constants';
import config from '../../../../../config/app.config';

const CheckInModal = ({ toggleCheckInModal, kycData, activeLevel }) => {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();

  useEffect(() => {
    const checkInModalConfig = {
      apiUrl: config.CHECK_IN_URL,
      // jwt: config.CHECK_IN_JWT,
      sdkKey: config.CHECK_IN_SDK,
      containerId: 'checkin-component',
      flowName: CHECK_IN_FLOW_NAME[ activeLevel ]?.flow || '',
      locale: i18n.language || 'en',
      profile: [
        {
          value: kycData.firstName,
          category: 'First name',
        },
        {
          value: kycData.lastName,
          category: 'Last name',
        },
        {
          value: dayjs(kycData.dateOfBirth).format('YYYY-MM-DD'),
          category: 'Date of birth',
        },
        // {
        //   value: kycData.accountNumber,
        //   category: 'Account number',
        // },
        // {
        //   value: kycData.gender,
        //   category: 'Gender',
        // },
      ],
      metadata: {
        externalId: '123456',
      },
      address: {
        country: 'IND',
        postcode: kycData.postCode,
        addressLine: kycData.residentialAddress,
        city: kycData.city,
      },

      onComplete(data) {
        // actions to perform if application was successfully completed
        const checkInState = { kycData: { applicationID: data.applicationId }, level: {} };
        if (activeLevel === 'LEVEL2') {
          checkInState.level.LEVEL2 = true;
          checkInState.level.LEVEL3 = true;
          // dispatch(setApplicationIDs({ applicationIDLevel2: data.applicationId }));
          dispatch(addKycIdStart({ kycFlowId: data.applicationId, level: 2 }));
        } else {
          checkInState.level[ activeLevel ] = true;
          if (activeLevel === 'LEVEL4') {
            // dispatch(setApplicationIDs({ applicationIDLevel4: data.applicationId }));
            dispatch(addKycIdStart({ kycFlowId: data.applicationId, level: 4 }));
          } else {
            // dispatch(setApplicationIDs({ applicationIDLevel5: data.applicationId }));
            dispatch(addKycIdStart({ kycFlowId: data.applicationId, level: 5 }));
          }
        }
        // localStorage.setItem(CHECK_IN_FLOW_NAME[ activeLevel ]?.key, data.applicationId);
        dispatch(setKycData(checkInState));
        toggleCheckInModal(null);
      },
      onFail(data) {
        // console.log('Something failed');
        // console.log(data.code, data.message);
        notify('ERROR', data.message);
      },
    };
    if (kycData && CHECK_IN_FLOW_NAME?.[ activeLevel ]?.flow)
      // console.log(config);
      window.getidWebSdk.init(checkInModalConfig);
    // console.log('# window', window);
  }, [ i18n.language, kycData, dispatch, toggleCheckInModal, activeLevel ]);

  return (
    <>
      {/* <div style={{ textAlign: 'center' }}>Kyc</div> */}
      <div id="checkin-component" />
    </>
  );
};

export default CheckInModal;
