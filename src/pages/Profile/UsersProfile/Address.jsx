import React, { useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { ProfileUserIcon } from 'components/ui-kit/Icons/iconComponents/ProfileUserIcon';
import { LOADER_HANDLER_TYPES, ROUTE_PATHS } from 'constants/index';
import InputField from 'components/molecules/Input/InputField';
import { Form, Formik, ErrorMessage } from 'formik';
import Loader from 'components/ui-kit/Loader/index';
import Button from 'components/molecules/Button/index';
import { ReactSelect } from 'components/molecules/ReactSelect/index';
import { getAddressStart, getCountryStart, updateAddressStart } from '../../../redux-saga/redux/userProfile/index';
import { updateAddressSchema } from './schema';

const Address = () => {
	const { pathname } = useLocation();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const formik = useRef();

	useEffect(() => {
		dispatch(getCountryStart());
		dispatch(getAddressStart());
	}, [dispatch]);

	const { countryList , addressData ,addressLoading} = useSelector((state) => state.sportbook.userProfile);



	const handleCustomSubmit = (formValues) => {
		const { city, zipCode, countryCode, address } = formValues || {};      

		dispatch(
			updateAddressStart({
						city,
						zipCode: String(zipCode),
						countryCode,
						address,
					})
				);
			}	

	const countryData = useMemo(() => {
		const updatedData = {};
		countryList?.forEach((item) => {
			const temp = { ...item };
			temp.label = temp.name;
			temp.value = temp.code;
			updatedData[temp.code] = temp;
		});
		return updatedData;
	}, [countryList]);
	return (
		<div
			className={`tab-pane fade ${
				pathname === ROUTE_PATHS.PROFILE ? 'show active' : ''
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
						address: addressData?.address || '',
						city: addressData?.city || '',
						zipCode: addressData?.zipCode || '',
						countryCode: addressData?.countryCode || '',
					}}
					validationSchema={updateAddressSchema(t)}
					validateOnMount
					validateOnBlur
					validateOnChange
					onSubmit={(formValues) => handleCustomSubmit(formValues)}
				>
					{({ values, handleBlur, handleChange, setFieldValue }) => (
						<Form autoComplete="off">
							<div className="profile-heading mb-3">
								<h4 className="m-0">
									<ProfileUserIcon /> {t('Address')}
								</h4>
							</div>
							<div className="d-flex col-lg-12 gap-1 mb-2 form-group">
								<div className="col-lg-6 col-6 w-2 ">
									<label
										htmlFor="country"
										className="form-label text-uppercase"
									>
										{t('Country')}
										<span className="color-red">&nbsp;*</span>
									</label>
									<ReactSelect
										type="text"
										placeholder={t('Country')}
										id="countryCode"
										name="countryCode"
										style={{ height: '40px' }}
										value={countryData[values.countryCode]}
										options={Object.values(countryData || {})}
										onChange={(selectedOption) => {
											setFieldValue('countryCode', selectedOption.value);
										}}
										onBlur={handleBlur}
										maxLength={50}
										haslabel="yes"
										required
										labeltext={t('country')}
									/>
									<ErrorMessage
										component="div"
										name="country"
										className="error-message"
									/>
								</div>

								<div className="col-lg-6 col-6">
									<InputField
										type="text"
										placeholder={t('Address')}
										className="form-control shadow-none"
										id="address"
										name="address"
										value={values.address}
										onChange={handleChange}
										onBlur={handleBlur}
										maxLength={50}
										haslabel="yes"
										required
										labeltext={t('address')}
									/>
									<ErrorMessage
										component="div"
										name="address"
										className="error-message"
									/>
								</div>
							</div>
							<div className="d-flex col-lg-12 gap-1 mb-2 form-group">
								<div className="col-lg-6 col-6">
									<InputField
										type="text"
										placeholder={t('City')}
										className="form-control shadow-none"
										id="city"
										name="city"
										value={values.city}
										onChange={handleChange}
										onBlur={handleBlur}
										maxLength={50}
										haslabel="yes"
										required
										labeltext={t('city')}
									/>
									<ErrorMessage
										component="div"
										name="city"
										className="error-message"
									/>
								</div>
								<div className="col-lg-6 col-6">
									<InputField
										type="text"
										placeholder={t('Zip Code')}
										className="form-control shadow-none"
										id="zipCode"
										name="zipCode"
										value={values.zipCode}
										onChange={handleChange}
										onBlur={handleBlur}
										maxLength={6}
										haslabel="yes"
										required
										labeltext={t('zip Code')}
									/>
									<ErrorMessage
										component="div"
										name="zipCode"
										className="error-message"
									/>
								</div>
							</div>
							<div className="d-flex col-lg-12 gap-1 mb-2 form-group">
								<div className="auth-btn-wrap w-100 d-flex justify-content-end align-items-center">
									<Button
										type="submit"
										className="btn btn-primary"
										style={{
											margin: '10px',
											marginLeft: '600px',
										}}
										disabled={addressLoading}
										buttonlabel={
											addressLoading ? (
												<Loader variant={LOADER_HANDLER_TYPES.submit} />
											) : (
												<span>{t('update')}</span>
											)
										}
									/>
								</div>
							</div>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	);
};

export default React.memo(Address);
