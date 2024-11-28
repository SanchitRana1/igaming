import React, { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Form, Formik, ErrorMessage } from 'formik';
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from 'dayjs';
import moment from 'moment';
import Button from 'components/molecules/Button/index';
import { ProfileUserIcon } from 'components/ui-kit/Icons/iconComponents/ProfileUserIcon';
import { LOADER_HANDLER_TYPES, ROUTE_PATHS } from 'constants/index';
import InputField from 'components/molecules/Input/InputField';
import { useDispatch, useSelector } from 'react-redux';
import Loader from 'components/ui-kit/Loader/index';
import { privateDataSchema } from './schema';
import { updateUserProfileStart } from '../../../redux-saga/redux/userProfile/index'

const PrivateData = () => {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const formik = useRef();
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const { userInfo, userInfoLoading } = useSelector((state) => state.sportbook.userInfo);
  const { loading } = useSelector(state => state?.sportbook?.userProfile)

  const handlePrivateData = async (formData) => {
    const tempFormData = { ...formData };
    // if (tempFormData.dateOfBirth) {
    // 	console.log(tempFormData.dateOfBirth);
    // 	tempFormData.dateOfBirth = momentDate(tempFormData.dateOfBirth);
    // }

    dispatch(updateUserProfileStart({
      params: tempFormData,
    }))

  };

  return (
    <div
      className={`tab-pane fade ${pathname === ROUTE_PATHS.PROFILE ? 'show active' : ''
        }`}
      id="v-pills-profile"
      role="tabpanel"
      aria-labelledby="v-pills-profile-tab"
    >
      <div className="profile-tab-content-wrap">
        <Formik
          enableReinitialize
          innerRef={formik}
          initialValues={{
            username: userInfo?.username || '',
            firstName: userInfo?.firstName || '',
            lastName: userInfo?.lastName || '',
            dateOfBirth:
              userInfo?.dateOfBirth ||
              moment().subtract(18, 'years').utc().toDate(),
          }}
          validationSchema={privateDataSchema(t)}
          validateOnMount
          validateOnBlur
          validateOnChange
          onSubmit={(formValues) => handlePrivateData(formValues)}
        >
          {({ values, handleBlur, handleChange, setFieldValue }) => (
            <Form autoComplete="off">
              <div className="profile-heading mb-3">
                <h4 className="m-0">
                  <ProfileUserIcon /> {t('accountInfo')}
                </h4>
              </div>
              <div className="d-flex col-lg-12 gap-1 mb-2 form-group">
                <div className="col-lg-6 col-6">
                  <InputField
                    type="text"
                    placeholder={t('profileFName')}
                    className="form-control shadow-none"
                    id="firstName"
                    name="firstName"
                    value={values.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={50}
                    haslabel="yes"
                    required
                    labeltext={t('profileFName')}
                  />
                  <ErrorMessage
                    component="div"
                    name="firstName"
                    className="error-message"
                  />
                </div>
                <div className="col-lg-6 col-6">
                  <InputField
                    type="text"
                    placeholder={t('profileLname')}
                    className="form-control shadow-none"
                    id="lastName"
                    name="lastName"
                    value={values.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={50}
                    haslabel="yes"
                    required
                    labeltext={t('last Name')}
                  />
                  <ErrorMessage
                    component="div"
                    name="lastName"
                    className="error-message"
                  />
                </div>
              </div>
              <div className="d-flex col-lg-12 gap-1 mb-2 form-group">
                <div className="col-lg-6 col-6">
                  <InputField
                    type="text"
                    placeholder={t('profileUserName')}
                    className="form-control shadow-none"
                    id="username"
                    name="username"
                    value={values.username}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    maxLength={50}
                    haslabel="yes"
                    required
                    labeltext={t('profileUserName')}
                  />
                  <ErrorMessage
                    component="div"
                    name="username"
                    className="error-message"
                  />
                </div>
                <div className="col-lg-6 col-6">
                  <div className="d-flex flex-column ">
                    <label htmlFor="DOB" className="form-label text-uppercase">
                      {t('Date of Birth')}
                      <span className="color-red">&nbsp;*</span>
                    </label>
                    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={i18n?.language || "en"}>
                      <DesktopDatePicker
                        id="start-date"
                        value={dayjs(values.dateOfBirth)}
                        onChange={(date) => {
                          if (date) {
                            setFieldValue('dateOfBirth', date)
                          }
                        }}
                        renderInput={(params) => {
                          const { inputProps } = params;
                          inputProps.placeholder = t("TRANSACTIONS.FROM_DATE");

                          return (
                            <div >
                              <InputField
                                // eslint-disable-next-line react/jsx-props-no-spreading
                                className="form-control shadow-none" {...params} />
                            </div>
                          );
                        }}
                        disablePast={false}
                        disableFuture
                        slotProps={{
                          layout: {
                            sx: {
                              backgroundColor: '#121C27',
                            }
                          },
                          textField: {
                            sx: { backgroundColor: '#121C27' }
                          }
                        }}
                      />
                    </LocalizationProvider>
                    <ErrorMessage
                      component="div"
                      name="dateOfBirth"
                      className="error-message"
                    />
                  </div>
                </div>
              </div>
              <div className="auth-btn-wrap w-100 d-flex justify-content-end align-items-center">
                <Button
                  type="submit"
                  className="btn btn-primary "
                  disabled={userInfoLoading || loading}
                  buttonlabel={
                    (loading || userInfoLoading) ? (
                      <Loader variant={LOADER_HANDLER_TYPES.submit} />
                    ) : (
                      <span>{t('update')}</span>
                    )
                  }
                />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
export default React.memo(PrivateData);
