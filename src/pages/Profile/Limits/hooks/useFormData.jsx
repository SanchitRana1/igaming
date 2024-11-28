import React, { useMemo } from 'react';
import WagerLimit from '../components/WagerLimit';
import LossLimit from '../components/LossLimit';
import DepositLimit from '../components/DepositLimit';
// import TakeABreak from '../components/TakeABreak'
import SessionLimit from '../components/SessionLimit';
import SelfExclusion from '../components/SelfExclusion';

export const useFormData = ({
	t,
	userDetails,
	showInput,
	setShowInput,
	showCheckbox,
	setShowCheckbox,
	// handleTakeABreak,
	handleSessionLimit,
	handleSelfExclusion,
	popover,
	handleWagerLimitSubmit,
	handleLossLimitSubmit,
	handleDepositLimitSubmit,
	userCurrencySymbol,
}) => {
	const tabsData = useMemo(
		() => [
			{
				name: 'Wager Limit',
				content: () => (
					<WagerLimit
						userDetails={userDetails}
						showInput={showInput}
						setShowInput={setShowInput}
						setShowCheckbox={setShowCheckbox}
						t={t}
						showCheckbox={showCheckbox}
						handleWagerLimitSubmit={handleWagerLimitSubmit}
						userCurrencySymbol={userCurrencySymbol}
					/>
				),
			},
			{
				name: 'Loss Limit',
				content: () => (
					<LossLimit
						userDetails={userDetails}
						showCheckbox={showCheckbox}
						showInput={showInput}
						setShowCheckbox={setShowCheckbox}
						setShowInput={setShowInput}
						handleLossLimitSubmit={handleLossLimitSubmit}
						userCurrencySymbol={userCurrencySymbol}
						t={t}
					/>
				),
			},
			{
				name: 'Deposit Limit',
				content: () => (
					<DepositLimit
						t={t}
						userDetails={userDetails}
						showCheckbox={showCheckbox}
						showInput={showInput}
						setShowCheckbox={setShowCheckbox}
						setShowInput={setShowInput}
						handleDepositLimitSubmit={handleDepositLimitSubmit}
						userCurrencySymbol={userCurrencySymbol}
					/>
				),
			},
			// {
			//   name: 'Take a break',
			//   content: () => <TakeABreak handleTakeABreak={handleTakeABreak} t={t} />
			// },
			{
				name: 'Session Limit',
				content: () => (
					<SessionLimit
						userDetails={userDetails}
						handleSessionLimit={handleSessionLimit}
						t={t}
					/>
				),
			},
			{
				name: 'Self Exclusion',
				content: () => (
					<SelfExclusion
						handleSelfExclusion={handleSelfExclusion}
						popover={popover}
						t={t}
					/>
				),
			},
		],
		[userDetails]
	);
	return tabsData;
};
