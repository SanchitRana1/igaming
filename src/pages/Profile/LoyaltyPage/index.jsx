/* eslint-disable no-unsafe-optional-chaining */

import React from 'react';

import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTE_PATHS } from 'constants/index';
import {
	Grid,
	Typography,
	Popover,
	//   Button,
	LinearProgress,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

import { LoyaltyBonusIcon } from 'components/ui-kit/Icons/iconComponents/LoyaltyBonusIcon';
import { useLocation } from 'react-use/lib/index';
import useLoyalty from './hooks/useLoyalty';
import { AccountContainer } from './style';
// import useStyles from './Loyalty.styles';

const LoyaltyDetails = () => {
	const { loyaltyDetails } = useLoyalty();
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = React.useState(null);

	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};
	const open = Boolean(anchorEl);
	const id = open ? 'simple-popover' : undefined;
	const { pathname } = useLocation();

	return (
		<div
			className={`tab-pane fade ${
				pathname === ROUTE_PATHS.LOYALTY ? 'show active' : ''
			}`}
			id="v-pills-loyalty"
			role="tabpanel"
			aria-labelledby="v-pills-loyalty-tab"
		>
			{/* <div className='profile-card-wrap '> */}
			<AccountContainer className="loyalityContainer p-0">
				{
					<Grid className="profile-card-wrap">
						<div className="profile-heading mb-3 ">
							<h4 className="mt-0 mb-4 ">
								<LoyaltyBonusIcon /> {t('loyaltyPage')}
							</h4>
						</div>
						<Grid item xs={12} alignItems="center" justifyContent="center">
							<div className="loyal-head-wrap profile-card-wrap">
								<div className="coinbox">
									<div className="coin-inner-head">
										<p
											className="coinBoxSubtitleText"
											style={{ color: '#fff' }}
										>
											Loyalty Points
										</p>
										<InfoOutlinedIcon
											onClick={handleClick}
											style={{
												marginBottom: 'auto',
												color: '#fff',
											}}
										/>
										<Popover
											id={id}
											open={open}
											anchorEl={anchorEl}
											onClose={handleClose}
											anchorOrigin={{
												vertical: 'bottom',
												horizontal: 'left',
											}}
											style={{
												right: '500px',
												minWidth: '400px',
											}}
										>
											<Typography sx={{ p: 2 }}>
												<span>
													These Loyalty Points can be used for getting cashback.
													Find out more on our &nbsp;
													<Link to="/loyalty-bonus"> Loyalty Page</Link>&nbsp;.
												</span>
											</Typography>
										</Popover>
									</div>
									<div className="coin-inner-bottom">
										<h6 className="titleText" style={{ color: '#fff' }}>
											{loyaltyDetails?.currentPoint &&
												loyaltyDetails?.currentPoint.toFixed(2)}{' '}
											points
										</h6>
									</div>
								</div>
								<div className="levelBox">
									<p className="subtitleText" style={{ color: '#fff' }}>
										Loyalty per currency:{' '}
										<span className="text-lowercase">
											x{loyaltyDetails?.pointPerUnit}
										</span>
									</p>
									<div>
										<h6 className="titleText" style={{ color: '#fff' }}>
											Loyalty level: 1{loyaltyDetails?.level}
										</h6>
										{loyaltyDetails?.maxLevel && (
											<small
												className="d-block text-right"
												style={{ color: 'var(--green)' }}
											>
												Max Level Reached
											</small>
										)}
									</div>
								</div>
							</div>
						</Grid>
						<Grid xs={12}>
							{loyaltyDetails?.endPoint !== 0 && !loyaltyDetails?.maxLevel && (
								<div className="progressBarContainer">
									<div className="levelImg">
										<img
											src="/assets/images/common/level-img .png"
											className="levelImg"
											alt="level number"
										/>
										<p className="levelNumber">1{loyaltyDetails?.level}</p>
									</div>

									<p className="levelNumberText">
										Level {loyaltyDetails?.level}
									</p>

									{loyaltyDetails?.currentPoint !== undefined &&
										loyaltyDetails?.currentPoint !== null &&
										loyaltyDetails?.startPoint !== undefined &&
										loyaltyDetails?.startPoint !== null &&
										loyaltyDetails?.endPoint && (
											<>
												<p className="percentageText">
													<span className="text-white">
														{parseFloat(
															((loyaltyDetails?.currentPoint -
																loyaltyDetails?.startPoint) /
																(loyaltyDetails?.endPoint -
																	loyaltyDetails?.startPoint)) *
																100
														).toFixed(2)}
														%
													</span>{' '}
													({loyaltyDetails?.currentPoint.toFixed(2)} points)
												</p>
												<div className="progressParent">
													{/* <ProgressBar now={parseFloat(((loyaltyDetails?.currentPoint - loyaltyDetails?.startPoint) / (loyaltyDetails?.endPoint - loyaltyDetails?.startPoint)) * 100).toFixed(2)} /> */}
													<LinearProgress
														variant="determinate"
														value={parseFloat(
															((loyaltyDetails?.currentPoint -
																loyaltyDetails?.startPoint) /
																(loyaltyDetails?.endPoint -
																	loyaltyDetails?.startPoint)) *
																100
														).toFixed(2)}
													/>
													<div
														className="progressNumber"
														style={{
															left: `${parseFloat(
																((loyaltyDetails?.currentPoint -
																	loyaltyDetails?.startPoint) /
																	(loyaltyDetails?.endPoint -
																		loyaltyDetails?.startPoint)) *
																	100
															).toFixed(2)}%`,
														}}
													>
														{loyaltyDetails?.level}
													</div>
												</div>
												<div className="d-sm-flex justify-content-sm-between mt-3">
													<p className="level-text text-white mr-3">
														Level {loyaltyDetails?.level}
													</p>
													<p className="level-text text-sm-right mt-2 mt-sm-0">
														{(
															loyaltyDetails?.endPoint -
															loyaltyDetails?.currentPoint
														).toFixed(2)}{' '}
														points to reach{' '}
														<span className="text-white">
															Level {loyaltyDetails?.level + 1}
														</span>
													</p>
												</div>
											</>
										)}
								</div>
							)}
						</Grid>
					</Grid>
				}
			</AccountContainer>
		</div>
		// </div>
	);
};

export default LoyaltyDetails;
