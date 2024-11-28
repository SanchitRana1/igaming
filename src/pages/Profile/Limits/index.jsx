/* eslint-disable react/no-array-index-key */
import React from 'react';
import { Buffer } from 'buffer';
import { useTranslation } from 'react-i18next';
import { Popover, Dialog, DialogContent, DialogTitle } from '@mui/material';
import InputField from 'components/molecules/Input/InputField';
import { updatePasswordStatus } from 'redux-thunk/redux/slices/limits.slice';
import TabsComponent from 'components/molecules/CustomTab/TabPanel';
import { getUpdateLimitStart, getUpdateSelfExecuionStart, getUpdateSessionStart } from '../../../redux-saga/redux/userProfile/index';
import useLimit from './hooks/useLimits';
// import { setDailyLimitStart, setDepositLimitStart, setDisableUntilStart, setLossLimitStart, setSessionTimeStart, updatePasswordStatus } from '../../store/redux-slices/limits'
// import Loader from '../../components/Loader'

import { useFormData } from './hooks/useFormData';

const Limits = () => {
	const {
		password,
		showModal,
		userDetails,
		showInput,
		showCheckbox,
		// userDetailsLoading,
		languageData,
		setShowCheckbox,
		setShowInput,
		dispatch,
		setPassword,
		setShowModal,
		handleTakeABreak,
		handleSelfExclusion,
		handleSessionLimit,
		handleWagerLimitSubmit,
		selectedLimitToSave,
		handleLossLimitSubmit,
		handleDepositLimitSubmit,
		userCurrencySymbol,
	} = useLimit();
	const { t } = useTranslation();
	// const {setDailyLimitStart, setDepositLimitStart, setDisableUntilStart, setLossLimitStart, setSessionTimeStart, updatePasswordStatus} = ()=>{}
	const popover = (
		<Popover className="loyalty-popover" open>
			{/* <Popover.Body>
        <ol>
          <li>{t('select')} <span style={{ color: 'var(--green)' }}>{t('current')}</span> {t('currentPortalBlock')}</li>
          <li>{t('select')} <span style={{ color: 'var(--green)' }}>{t('all')}</span> {t('allPortalBlock')}</li>
        </ol>
      </Popover.Body> */}
		</Popover>
	);

	const limitSubmitHandler = (e) => {
		e.preventDefault();
		if (
			showModal?.wagerLimit ||
			showModal?.depositLimit ||
			showModal?.lossLimit
		) {
			dispatch(
				getUpdateLimitStart({					
						limitId: selectedLimitToSave.limitId,
						value: selectedLimitToSave.value,
						password: Buffer.from(password).toString('base64'),
				
				})
			);
		}

		if (showModal?.sessionLimit) {
			dispatch(
				getUpdateSessionStart({
					data: {
						// eslint-disable-next-line no-unsafe-optional-chaining
						sessionLimit: parseInt(selectedLimitToSave?.value, 10),
						password: Buffer.from(password).toString('base64'),
					},
				})
			);
		}
		// if (showModal?.takeABreak) {
		//   dispatch(
		//     setDisableUntilStart({
		//       data: {
		//         expireIn: confirmMsg?.value,
		//         selfExclusionType: 'temporary',
		//         password: Buffer.from(password).toString('base64')
		//       }
		//     })
		//   )
		// }

		if (showModal?.selfExclusion) {
			dispatch(
				getUpdateSelfExecuionStart({
					data: {
						expireIn:
							selectedLimitToSave?.value !== 'permanent'
								? selectedLimitToSave?.value
								: '',
						selfExclusionType:
							selectedLimitToSave?.value !== 'permanent'
								? 'temporary'
								: 'permanent',
						password: Buffer.from(password).toString('base64'),
					},
				})
			);
		}
		setShowModal({
			...showModal,
			wagerLimit: false,
			lossLimit: false,
			depositLimit: false,
			takeABreak: false,
			sessionLimit: false,
			selfExclusion: false,
		});
	};

	return (
		<div className="limit-container">
			<TabsComponent
				tabs={useFormData({
					t,
					userDetails,
					showInput,
					setShowInput,
					showCheckbox,
					setShowCheckbox,
					handleTakeABreak,
					handleSessionLimit,
					handleSelfExclusion,
					popover,
					handleWagerLimitSubmit,
					handleLossLimitSubmit,
					handleDepositLimitSubmit,
					userCurrencySymbol,
				})}
			/>

			<Dialog
				open={
					showModal?.wagerLimit ||
					showModal?.takeABreak ||
					showModal?.lossLimit ||
					showModal?.depositLimit ||
					showModal?.sessionLimit ||
					showModal?.selfExclusion
				}
				onCLose={() => {
					setShowModal({
						...showModal,
						wagerLimit: false,
						lossLimit: false,
						depositLimit: false,
						takeABreak: false,
						sessionLimit: false,
						selfExclusion: false,
					});
					setPassword('');
				}}
				size="md"
				className="limit-dialog-modal form-group "
				aria-labelledby="contained-modal-title-vcenter"
			>
				<>
					<DialogTitle className="d-flex">
						{selectedLimitToSave?.modalHeader}
						<button
							type="button"
							onClick={() =>
								setShowModal({
									...showModal,
									wagerLimit: false,
									lossLimit: false,
									depositLimit: false,
									takeABreak: false,
									sessionLimit: false,
									selfExclusion: false,
								})
							}
							className="limit-modal-close-button"
						>
							X
						</button>
					</DialogTitle>
					<DialogContent>
						<div className="d-flex gap-2">
							{selectedLimitToSave?.changedValues
								?.split(',')
								?.map((item, i) => (
									// eslint-disable-next-line react/no-array-index-key

									<h6 className="limit-value" key={`limit-modal ${i}`}>
										{item && item.includes(':') ? (
											<>
												<span style={{ float: 'left', marginRight: '5px' }}>
													{item.split(':')?.[0]}:
												</span>{' '}
												<span style={{ color: '#EBB4FF' }}>
													{item.split(':')?.[1]}
												</span>
											</>
										) : (
											item
										)}
									</h6>
								))}
						</div>
						<span>{selectedLimitToSave?.info}</span>
						<form onSubmit={limitSubmitHandler}>
							{selectedLimitToSave?.showFooter && (
								<div className="position-relative limit-input-content mt-3">
									<InputField
										name="password"
										// type="password"
										className="form-control shadow-none"
										id="exampleInputPassword1"
										placeholder={t('passwordPlaceholder')}
										value={password}
										required
										onChange={(e) => {
											setPassword(e?.target?.value);
										}}
										// pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
									/>
								</div>
							)}
							<br />

							<span className="text-info mt-1 br-1">
								{t('signupErrorsPasswordPattern')} {languageData?.loginPassword}
							</span>
							<br />
							{selectedLimitToSave?.showFooter && (
								<button
									className="btn btn-primary float-right mt-3"
									disabled={password === ''}
									type="submit"
								>
									{t('signupConfirm')}
								</button>
							)}
						</form>
						{!selectedLimitToSave?.showFooter && (
							<button
								type="button"
								className="btn btn-primary mt-3 float-right"
								onClick={() => {
									setShowModal({
										...showModal,
										wagerLimit: false,
										lossLimit: false,
										depositLimit: false,
										takeABreak: false,
										sessionLimit: false,
										selfExclusion: false,
									});
									setPassword('');
									dispatch(updatePasswordStatus(null));
								}}
							>
								{t('ok')}
							</button>
						)}
					</DialogContent>
				</>
			</Dialog>
		</div>
	);
};

export default Limits;
