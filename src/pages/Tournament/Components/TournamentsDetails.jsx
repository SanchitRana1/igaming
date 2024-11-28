/* eslint-disable no-shadow */
/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/mouse-events-have-key-events */
/* eslint-disable jsx-a11y/img-redundant-alt */
/* eslint-disable no-param-reassign */
/* eslint-disable react/prop-types */
import React, { useMemo, useState } from 'react';
import Button from 'components/molecules/Button/index';
import { momentConvertInTime, momentDate } from 'helpers/moment.helpers';
import './tournamentsDetails.scss';
import { Grid, Typography, ListItem, List } from '@mui/material';
import { isEmpty } from 'lodash';

import { useSelector, useDispatch } from 'react-redux';
import {
	getTournamentDetails,
	tournamentEnroll,
	tournamentReBuyEnroll,
} from 'redux-thunk/thunk/tournament.thunk';
import { ReactSelect } from 'components/molecules/ReactSelect/index';
import { ReawardIcon } from 'components/ui-kit/Icons/iconComponents/ReawardIcon';
import GameThumbnail from '../../../assets/images/game-img.png';
import TournamentSportSection from './GameSection/index';
import { StyledTournamenCards } from './style';
import { setUserLoginPopup } from '../../../redux-saga/redux/authentication/index';

const TournamentsDetails = ({
	tournamentDetails,
	weekday,
	t,
	currencyId,
	setCurrencyId,
}) => {
	const { isLoggedIn} = useSelector((state) => state?.sportbook?.authentication)
	const { allCurrencies } = useSelector((state) => state.gameSetting);

	const { leaderBoardData, tournamentTransactionData } = useSelector(
		(state) => state.tournament
	);
	const dispatch = useDispatch();
	let validOnDays = '';
	const [activeTab, setActiveTab] = useState('info');
	const handleTabClick = (tab) => {
		setActiveTab(tab);
	};
	const { user } = useSelector((state) => state.user);
	const defaultWalletId = user?.user?.wallets?.find(
		(data) => data?.isDefault === true
	)?.id;

	const currencyOptions = useMemo(() => {
		const options = allCurrencies?.map(({ name, id }) => ({
			label: name,
			value: id,
		}));

		return options;
	}, [allCurrencies]);

	if (tournamentDetails?.validOnDays) {
		[...`${tournamentDetails.validOnDays}`]?.map((day, idx) => {
			if (day) {
				validOnDays += `${weekday[idx]}, `;
			}
			return null;
		});
		tournamentDetails = {
			...tournamentDetails,
			validOnDays,
		};
	}
	const tableContainerStyle = {
		maxHeight: '300px', // Adjust the height as needed
		overflowY: 'auto',
	};

	return isEmpty(tournamentDetails) ? (
		<section className="promotions-details-section">
			<div className="description-text-box mt-5 d-flex justify-content-center">
				<h6 className="title-text">No data found!</h6>
			</div>
		</section>
	) : (
		<>
			<StyledTournamenCards className="tournament-main-card">
				<Grid container spacing={1} style={{ justifyContent: 'end' }}>
					<Grid item xs={3} md={3} lg={3}>
						<ReactSelect
							options={currencyOptions}
							className="selectProvider"
							classNamePrefix="selectProvider"
							placeholder="Select Currency"
							value={{
								label: currencyOptions?.find(
									(currency) => currency.value === currencyId
								)?.label,
								value: currencyId,
							}}
							onChange={({ value }) => {
								setCurrencyId(value);
							}}
						/>
					</Grid>
				</Grid>
				<Grid container spacing={1}>
					<Grid item xs={12} md={12} lg={7}>
						<Grid container spacing={1} className="tournament-container">
							<Grid item xs={6} sm={3} lg={4}>
								<Grid className="tournament-img-wrap">
									{tournamentDetails?.tournament?.image ? (
										<img
											alt="Game img"
											src={tournamentDetails?.tournament?.image}
											onError={(e) => {
												e.target.src = GameThumbnail.src;
											}}
										/>
									) : (
										<img src={GameThumbnail} alt="Game img" />
									)}
								</Grid>
							</Grid>
							<Grid item xs={12} sm={9} lg={8}>
								<Grid className="tournament-top-right">
									{!tournamentDetails && (
										<Typography className="tournament-badge">
											{t(tournamentDetails?.tournament?.tournamentPeriod)}
										</Typography>
									)}
									<Typography className="tournament-heading" variant="h3">
										{tournamentDetails?.tournament?.name?.EN ||
											tournamentDetails?.tournament?.name?.EN?.EN}
									</Typography>
									<Grid className="tournament-date-wrap">
										<Grid className="tournament-date-card">
											<Typography suppressHydrationWarning>
												{t('start')}:{' '}
												{momentConvertInTime(
													tournamentDetails?.tournament?.startDate
												).slice(0, 12)}
											</Typography>
										</Grid>
										<Grid className="tournament-date-card">
											<Typography suppressHydrationWarning>
												{t('end')}:
												{momentConvertInTime(
													tournamentDetails?.tournament?.endDate
												).slice(0, 12)}
											</Typography>
										</Grid>
									</Grid>

									<Grid className="price-pool-wrap">
										<Grid className="price-pool-card-left">
											<Grid className="slide-text-2">
												{tournamentDetails?.tournament
													?.tournamentCurrencies?.[0]?.poolPrize !==
													tournamentDetails?.tournament
														?.tournamentCurrencies?.[0].rebuyFees && (
													<Typography
														variant="p"
														sx={{
															padding: '0 .4375rem',
															color: 'rgb(255, 232, 26)',
															fontSize: '1.25rem',
															fontWeight: 500,
															// textDecorationLine: 'line-through',
															textDecorationColor: 'red',
														}}
													>
														Pool Prize-{' '}
														{`${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.currency.symbol} ${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.poolPrize}`}{' '}
													</Typography>
												)}
											</Grid>
										</Grid>

										<Typography className="price-pool-card-left" variant="h5">
											{t('registration End Date')} -{' '}
											{momentConvertInTime(
												tournamentDetails?.tournament?.registrationEndDate
											).slice(0, 12)}
										</Typography>
									</Grid>
								</Grid>
							</Grid>
						</Grid>
						<Grid className="tournament-details-card text-center" container>
							<Grid item sm={4} xs={6} className="border-align">
								<Typography variant="p">Registration Fees</Typography>
								<Typography variant="h4">
									{`${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.currency.symbol}
												${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.entryFees}` || 'NA'}
								</Typography>
							</Grid>
							<Grid item sm={4} xs={6} className="border-align">
								<Typography variant="p">Rebuy Fees</Typography>
								<Typography variant="h4">
									{`${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.currency.symbol}
												${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.rebuyFees}` || 'NA'}
								</Typography>
							</Grid>

							<Grid item sm={4} xs={6} className="border-align">
								<Typography variant="p">Min Player Limit</Typography>
								<Typography variant="h4">
									{tournamentDetails?.tournament?.tournamentCurrencies?.[0]
										?.minPlayerLimit || 'NA'}
								</Typography>
							</Grid>
							{/* <Grid item sm={4} xs={6} className="border-align">
								<Typography variant="p">Rebuy Credit</Typography>
								<Typography variant="h4">100</Typography>
							</Grid> */}
							<Grid item sm={4} xs={6} className="border-align">
								<Typography variant="p"> Max Player Limit </Typography>
								<Typography variant="h4">
									{tournamentDetails?.tournament?.tournamentCurrencies?.[0]
										?.maxPlayerLimit || 'NA'}
								</Typography>
							</Grid>
							<Grid item sm={4} xs={6} className="border-align">
								<Typography variant="p">Amount Spent</Typography>
								<Typography variant="h4">
									{`${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.currency?.symbol}
												${tournamentDetails?.tournament?.userTournaments?.[0]?.amountSpent || '0'}`}
								</Typography>
							</Grid>
							<Grid item sm={4} xs={6} className="border-align">
								<Typography variant="p">Status</Typography>
								<Typography variant="h4">
									{tournamentDetails?.tournament?.status || 'NA'}
								</Typography>
							</Grid>
							{isLoggedIn && (
								<>
									<Grid item sm={4} xs={6} className="border-align">
										<Typography variant="p">Re Buy Left</Typography>
										<Typography variant="h4">
											{tournamentDetails?.tournament?.userTournaments?.[0]
												?.rebuyLimit || '0'}
										</Typography>
									</Grid>

									<Grid item sm={4} xs={6} className="border-align">
										<Typography variant="p">Points</Typography>
										<Typography variant="h4">
											{tournamentDetails?.tournament?.userTournaments?.[0]
												?.points || '0'}
										</Typography>
									</Grid>

									<Grid item sm={4} xs={6} className="border-align">
										<Typography variant="p">Win Points</Typography>
										<Typography variant="h4">
											{tournamentDetails?.tournament?.userTournaments?.[0]
												?.winPoints || '0'}
										</Typography>
									</Grid>
								</>
							)}
						</Grid>
					</Grid>

					<Grid item xs={12} md={12} lg={5} className="rightDetail">
						<Grid className="rightSection">
							<List>
								<ListItem
									className={activeTab === 'info' ? 'active' : ''}
									onClick={() => handleTabClick('info')}
								>
									Info
								</ListItem>
								<ListItem
									className={activeTab === 'rank' ? 'active' : ''}
									onClick={() => handleTabClick('rank')}
								>
									Leader Board
								</ListItem>
								{isLoggedIn && (
									<ListItem
										className={activeTab === 'bet History' ? 'active' : ''}
										onClick={() => handleTabClick('bet History')}
									>
										Bet History
									</ListItem>
								)}
							</List>
						</Grid>

						<Grid className="table-section" style={tableContainerStyle}>
							{activeTab === 'info' && (
								<>
									<Typography variant="h5">
										{/* <img
											src=""
											alt="prize"
										/> */}
										<ReawardIcon />
										Prize
									</Typography>
									<Grid className="info-table-detail">
										<Grid display="flex" justifyContent="space-between">
											<Typography className="table-content">
												<b>Rank</b>
											</Typography>
											<Typography className="table-content">
												<b>Prize</b>
											</Typography>
										</Grid>
										{tournamentDetails?.tournament?.tournamentCurrencies?.[0]
											?.tournamentPrizes ? (
											tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.tournamentPrizes?.map(
												(rankData, index) => (
													<Grid
														key={index}
														display="flex"
														justifyContent="space-between"
														className="table-content-parent"
													>
														<Typography className="table-content">
															<ReawardIcon />
															{rankData?.rank}
														</Typography>
														<Typography className="table-content">
															{`${tournamentDetails?.tournament?.tournamentCurrencies?.[0]?.currency?.symbol} ${rankData?.amount}`}
														</Typography>
													</Grid>
												)
											)
										) : (
											<Typography className="table-content">
												No prize data available.
											</Typography>
										)}
									</Grid>
								</>
							)}
							<Grid className="table-section" style={tableContainerStyle}>
								{activeTab === 'rank' && (
									<Grid className="rank-table-detail">
										<Grid display="flex" justifyContent="space-between">
											<Typography className="table-content">
												<b>Rank</b>
											</Typography>
											<Typography className="table-content">
												<b>User Name</b>
											</Typography>
											<Typography className="table-content">
												<b>Win Points</b>
											</Typography>
											{/* <Typography className="table-content">
				<b>Prize</b>
			</Typography> */}
										</Grid>
										{leaderBoardData?.leaderboard ? (
											leaderBoardData?.leaderboard?.map((item, index) => (
												<Grid
													key={index}
													display="flex"
													justifyContent="space-between"
													className="table-content-parent"
												>
													<Typography className="table-content">
														{index + 1}
													</Typography>
													<Typography className="table-content">
														{item?.user?.username.slice(0, 12)}
													</Typography>
													<Typography className="table-content">
														{item?.winPoints}
													</Typography>
												</Grid>
											))
										) : (
											<Typography className="table-content">
												No leaderboard data available.
											</Typography>
										)}
									</Grid>
								)}
							</Grid>
							<Grid className="table-section" style={tableContainerStyle}>
								{activeTab === 'bet History' && (
									<Grid className="rank-table-detail">
										<Grid display="flex" justifyContent="space-between">
											<Typography className="table-content">
												<b>Game</b>
											</Typography>
											<Typography className="table-content">
												<b>Points</b>
											</Typography>
											<Typography className="table-content">
												<b>Transaction Id</b>
											</Typography>
											<Typography className="table-content">
												<b>Purpose</b>
											</Typography>
											<Typography className="table-content">
												<b>Type</b>
											</Typography>
											<Typography className="table-content">
												<b>Date</b>
											</Typography>
										</Grid>
										{tournamentTransactionData?.tournamentTransactions ? (
											tournamentTransactionData?.tournamentTransactions?.map(
												(item, index) => (
													<Grid
														key={index}
														display="flex"
														justifyContent="space-between"
														className="table-content-parent"
													>
														<Typography className="table-content">
															{item?.casinoGame?.name}
														</Typography>
														<Typography className="table-content">
															{item?.points}
														</Typography>
														<Typography className="table-content">
															{item?.transactionId}
														</Typography>
														<Typography className="table-content">
															{item?.purpose}
														</Typography>
														<Typography className="table-content">
															{item?.type}
														</Typography>
														<Typography className="table-content">
															{momentDate(item?.createdAt)}
														</Typography>
													</Grid>
												)
											)
										) : (
											<Typography className="table-content">
												No transaction data available.
											</Typography>
										)}
									</Grid>
								)}
							</Grid>
						</Grid>
					</Grid>
				</Grid>
				<Grid>
					<Typography
						className="table-content"
						variant="p"
						sx={{
							// padding: '0 .4375rem',
							color: 'rgb(255, 232, 26)',
							fontSize: '1.25rem',
							fontWeight: 500,
							// textDecorationLine: 'line-through',
							textDecorationColor: 'red',
						}}
					>
						<b>Description</b>
					</Typography>
					<Typography>
						{tournamentDetails?.tournament?.description?.EN}
					</Typography>
				</Grid>
				<Grid>
					{isLoggedIn &&
						tournamentDetails?.tournament?.userTournaments?.length < 1 &&
						tournamentDetails?.tournament?.status === 'active' && (
							<Button
								variant="outlined"
								className="btn btn-secondary"
								disabled={
									new Date(
										tournamentDetails?.tournament?.registrationEndDate
									).getTime() <= new Date().getTime()
								}
								onClick={() => {
									dispatch(
										tournamentEnroll({
											tournamentId: Number(tournamentDetails?.tournament?.id),
											walletId: defaultWalletId,
											onSuccess: () =>
												dispatch(
													getTournamentDetails({
														tournamentId: Number(
															tournamentDetails?.tournament?.id
														),
														currencyId,
													})
												),
										})
									);
								}}
							>
								{tournamentDetails?.tournament?.userTournaments?.length > 0 ||
								tournamentDetails?.tournament?.status !== 'active'
									? 'Opted'
									: 'Opt In'}
							</Button>
						)}

					{!isLoggedIn && (
						<Button
							variant="outlined"
							className="btn btn-secondary"
							onClick={() => dispatch(setUserLoginPopup(true))}
						>
							Login
						</Button>
					)}

					{isLoggedIn && (
						<Button
							variant="outlined"
							className="btn btn-secondary"
							style={{ marginLeft: '10px' }}
							disabled={
								tournamentDetails?.tournament?.userTournaments?.length < 1 ||
								tournamentDetails?.tournament?.userTournaments?.[0]
									?.rebuyLimit === 0
							}
							onClick={() => {
								dispatch(
									tournamentReBuyEnroll({
										tournamentId: Number(tournamentDetails?.tournament?.id),
										walletId: defaultWalletId,
										onSuccess: () =>
											dispatch(
												getTournamentDetails({
													tournamentId: Number(
														tournamentDetails?.tournament?.id
													),
													currencyId,
												})
											),
									})
								);
							}}
						>
							Re-Buy
						</Button>
					)}
				</Grid>
			</StyledTournamenCards>

			<TournamentSportSection
				isOpt={tournamentDetails?.tournament?.userTournaments?.length > 0}
				isStartDate={momentConvertInTime(
					tournamentDetails?.tournament?.startDate
				).slice(0, 12)}
			/>
		</>
	);
};

export default TournamentsDetails;
