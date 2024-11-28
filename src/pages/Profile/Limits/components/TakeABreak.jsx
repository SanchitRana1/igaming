import { PropTypes } from 'prop-types';
import { Formik, ErrorMessage } from 'formik';
import React from 'react';
import Button from 'components/molecules/Button/index';
import { Typography } from '@mui/material/index';
import Creatable from 'react-select/creatable';
import { colourStyles } from 'components/molecules/ReactSelect/style';
import { takeABreak } from '../schema';

// eslint-disable-next-line react/prop-types
const TakeABreak = ({ handleTakeABreak, t }) => {
	const options = [
		{ value: 1, label: '1 Day' },
		{ value: 7, label: '7 Days' },
		{ value: 30, label: '30 Days' },
	];
	return (
		<Formik
			enableReinitialize
			initialValues={{
				takeABreak: '',
			}}
			validationSchema={takeABreak(t)}
			onSubmit={(formValues) => {
				handleTakeABreak(formValues);
			}}
		>
			{({ handleSubmit, setFieldValue }) => (
				<form className="mt-2 text-white">
					<Typography variant="h6">{t('takeABreak')}</Typography>
					<Typography>{t('takeABreakInfo')}</Typography>
					<div>
						<div>
							{/* <div className='form-group my-3'>
                <label htmlFor='takeABreak'>
                  {t('custom')} {t('timePeriod')}{' '}
                </label>
                <input
                  name='takeABreak'
                  type='text'
                  className='form-control text-white'
                  placeholder={t('timePeriodPlaceholder')}
                  id='takeABreak'
                  value={values?.takeABreak}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <ErrorMessage
                  component='div'
                  name='takeABreak'
                  className='text-danger'
                />
              </div> */}
							<small className="d-block mb-1 mt-2">{t('timePeriod')}</small>
							<div className="d-flex flex-wrap justify-content-between take-break-section w-100">
								<div className="d-flex gap-4 w-100">
									<Creatable
										type="number"
										placeholder="Enter or select an option"
										options={options}
										styles={colourStyles}
										isClearable
										onChange={(selectedOption) => {
											setFieldValue('takeABreak', `${selectedOption?.value}`);
										}}
										className="w-50"
									/>
									{/* <Button
								className="btn btn-days"
								type="button"
								active={values?.takeABreak === '1'}
								onClick={() => setFieldValue('takeABreak', '1')}
							>
								24 {t('hours')}
							</Button>
							<Button
								className="btn btn-days"
								type="button"
								active={values?.takeABreak === '7'}
								onClick={() => setFieldValue('takeABreak', '7')}
							>
								7 {t('days')}
							</Button>
							<Button
								className="btn btn-days"
								type="button"
								active={values?.takeABreak === '30'}
								onClick={() => setFieldValue('takeABreak', '30')}
							>
								30 {t('days')}
							</Button> */}
									{/* <div className="btn-container"> */}
									<div className="d-flex flex-wrap justify-content-between align-items-center">
										<Button
											type="submit"
											className="btn btn-primary ms-2"
											onClick={handleSubmit}
										>
											<span>{t('signupConfirm')} </span>
										</Button>
									</div>
								</div>
							</div>
							<ErrorMessage
								component="div"
								name="takeABreak"
								className="text-warning"
							/>
							{/* </div> */}
						</div>
					</div>
				</form>
			)}
		</Formik>
	);
};
TakeABreak.propTypes = {
	handleTakeABreak: PropTypes.func.isRequired,
};
export default TakeABreak;
