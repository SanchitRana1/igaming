import React from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { WithdrawalsIcon } from 'components/ui-kit/Icons/iconComponents/WithdrawalsIcon';
// import { goldICon } from 'components/ui-kit/Icons/png/index'
import { ROUTE_PATHS } from 'constants/index';

const Withdrawals = () => {
	const { pathname } = useLocation();
	const { t } = useTranslation();

	return (
		<div
			className={`tab-pane fade  ${
				pathname === ROUTE_PATHS.WITHDRAWALS ? 'show active' : ''
			}`}
			id="v-pills-withdrawals"
			role="tabpanel"
			aria-labelledby="v-pills-withdrawals-tab"
		>
			<div className="profile-card-wrap">
				<div className="profile-heading  d-flex align-items-center justify-content-between">
					<h4 className="m-0">
						<WithdrawalsIcon /> {t('withdrawals')}
					</h4>
				</div>
				<div className="balance-tabs">
					<ul
						className="nav nav-pills  horizontal-theme-tabs gap-2 mt-3"
						id="pills-tab"
						role="tablist"
					>
						<li className="nav-item" role="presentation">
							<button
								className="nav-link active"
								id="pills-all-chains-tab"
								data-bs-toggle="pill"
								data-bs-target="#pills-all-chains"
								type="button"
								role="tab"
								aria-controls="pills-all-chains"
								aria-selected="true"
							>
								{t('allChains')}
							</button>
						</li>
						<li className="nav-item" role="presentation">
							<button
								className="nav-link"
								id="pills-btc-tab"
								data-bs-toggle="pill"
								data-bs-target="#pills-btc"
								type="button"
								role="tab"
								aria-controls="pills-btc"
								aria-selected="false"
							>
								BTC
							</button>
						</li>
						<li className="nav-item" role="presentation">
							<button
								className="nav-link"
								id="pills-eth-tab"
								data-bs-toggle="pill"
								data-bs-target="#pills-eth"
								type="button"
								role="tab"
								aria-controls="pills-eth"
								aria-selected="false"
							>
								ETH
							</button>
						</li>
						<li className="nav-item" role="presentation">
							<button
								className="nav-link"
								id="pills-ltc-tab"
								data-bs-toggle="pill"
								data-bs-target="#pills-ltc"
								type="button"
								role="tab"
								aria-controls="pills-ltc"
								aria-selected="false"
							>
								LTC
							</button>
						</li>
						<li className="nav-item" role="presentation">
							<button
								className="nav-link"
								id="pills-sol-tab"
								data-bs-toggle="pill"
								data-bs-target="#pills-sol"
								type="button"
								role="tab"
								aria-controls="pills-sol"
								aria-selected="false"
							>
								SOL
							</button>
						</li>
						<li className="nav-item" role="presentation">
							<button
								className="nav-link"
								id="pills-ntf-tab"
								data-bs-toggle="pill"
								data-bs-target="#pills-ntf"
								type="button"
								role="tab"
								aria-controls="pills-ntf"
								aria-selected="false"
							>
								NTF
							</button>
						</li>
					</ul>
					<div className="tab-content" id="pills-tabContent">
						<div
							className="tab-pane fade show active"
							id="pills-all-chains"
							role="tabpanel"
							aria-labelledby="pills-all-chains-tab"
						>
							<div className="table-responsive">
								<table className="table theme-table">
									<thead>
										<tr>
											<th scope="col">{t('creditAmount')}</th>
											<th scope="col">{t('amount')}</th>
											<th scope="col">{t('dateOrTime')}</th>
											<th scope="col">{t('transactionTitle')}</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td colSpan={4} className="text-center text-white">
												{t('dataNotFound')}
											</td>
										</tr>
										{/* <tr>
                      <td>  <img src={goldICon} alt='Coin' className='me-2' />$5.000</td>
                      <td>1 SOL</td>
                      <td>Jul 9 2023, 10:07</td>
                      <td>
                        <a href='javascript:void(0);'>
                          {t('view')}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td>  <img src={goldICon} alt='Coin' className='me-2' />$5.000</td>
                      <td>1 SOL</td>
                      <td>Jul 9 2023, 10:07</td>
                      <td>
                        <a href='javascript:void(0);'>
                          {t('view')}
                        </a>
                      </td>
                    </tr> */}
									</tbody>
								</table>
							</div>
						</div>
						<div
							className="tab-pane fade"
							id="pills-btc"
							role="tabpanel"
							aria-labelledby="pills-btc-tab"
						/>
						<div
							className="tab-pane fade"
							id="pills-eth"
							role="tabpanel"
							aria-labelledby="pills-eth-tab"
						>
							...
						</div>
						<div
							className="tab-pane fade"
							id="pills-ltc"
							role="tabpanel"
							aria-labelledby="pills-ltc-tab"
						>
							...
						</div>
						<div
							className="tab-pane fade"
							id="pills-sol"
							role="tabpanel"
							aria-labelledby="pills-sol-tab"
						>
							...
						</div>
						<div
							className="tab-pane fade"
							id="pills-ntf"
							role="tabpanel"
							aria-labelledby="pills-ntf-tab"
						>
							...
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default React.memo(Withdrawals);
