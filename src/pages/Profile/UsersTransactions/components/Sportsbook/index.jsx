/* eslint-disable react/prop-types */
import React from 'react';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { useTranslation } from 'react-i18next';
import Loader from 'components/ui-kit/Loader';
import { LOADER_HANDLER_TYPES, TABLE_CELL_TYPE } from 'constants/index';
import { getTranslation } from 'helpers/translations.helpers';

const TRANSACTION_TYPE = {
	DEBIT: 'debit',
	CREDIT: 'credit',
};

const tableColumns = [
	{
		id: uuidv4(),
		label: getTranslation('gameId'),
		value: 'gameId',
		type: TABLE_CELL_TYPE.text,
	},
	{
		id: uuidv4(),
		label: getTranslation('date'),
		value: 'createdAt',
		type: TABLE_CELL_TYPE.date,
	},
	{
		id: uuidv4(),
		label: getTranslation('transactionId'),
		value: 'transactionId',
		type: TABLE_CELL_TYPE.text,
	},
	{
		id: uuidv4(),
		label: getTranslation('transactionAmount'),
		value: 'amount',
		type: TABLE_CELL_TYPE.number,
	},
	{
		id: uuidv4(),
		label: getTranslation('actionType'),
		value: 'actionType',
		type: TABLE_CELL_TYPE.text,
	},
	{
		id: uuidv4(),
		label: getTranslation('transactionType'),
		value: 'transactionType',
		type: TABLE_CELL_TYPE.text,
	},
];

const UsersSportsbookTransactions = (props) => {
	const { handleDownloadFile } = props;
	const { t } = useTranslation();
	const { usersSportsbookTransactions } = useSelector(
		(state) => state.transactions
	);
	const { [LOADER_HANDLER_TYPES.table]: loading } = useSelector(
		(state) => state.loader
	);

	return (
		<div
			className="tab-pane fade"
			id="pills-sportsbook"
			role="tabpanel"
			aria-labelledby="pills-sportsbook-tab"
		>
			<div className="tab-content" id="pills-tabContent">
				<div
					className="tab-pane fade show active"
					id="pills-withdrawalsCrypto"
					role="tabpanel"
					aria-labelledby="pills-withdrawalsCrypto-tab"
				>
					<div className="content-box">
						<div className="table-wrap">
							<div className="table-responsive">
								<table className="table theme-table">
									<thead>
										<tr>
											{tableColumns.map((column) => (
												<th
													key={column?.id}
													scope="col"
													className="text-uppercase text-center text-nowrap"
												>
													{column.label}
												</th>
											))}
										</tr>
									</thead>
									<tbody>
										{usersSportsbookTransactions?.rows?.length > 0 ? (
											usersSportsbookTransactions?.rows?.map((data) => (
												<tr key={data?.transactionId}>
													<td className="text-center">
														<div className="text-box">
															<span className="icon" />
															<span className="text">{data?.gameId}</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box justify-content-start">
															<span className="icon" />
															<span className="text">
																{moment
																	.utc(data?.createdAt)
																	.format('DD/MM/YYYY')}{' '}
																{t('at')}{' '}
																{moment.utc(data?.createdAt).format('h:mm A')}
															</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box">
															<span className="icon" />
															<span className="text">
																{data?.transactionId}
															</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box">
															<span
																className={`text ${
																	data?.transactionType ===
																	TRANSACTION_TYPE.CREDIT
																		? 'text-success'
																		: 'text-danger'
																}`}
															>
																{data?.amount}
															</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box">
															<span className="text text-uppercase">
																{data?.actionType}
															</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box justify-content-end">
															<span className="text text-uppercase">
																{data?.transactionType}
															</span>
														</div>
													</td>
												</tr>
											))
										) : (
											<tr>
												<td colSpan={6} className="text-center text-white">
													{loading ? (
														<Loader variant={LOADER_HANDLER_TYPES.table} />
													) : (
														t('dataNotFound')
													)}
												</td>
											</tr>
										)}
									</tbody>
								</table>
							</div>
						</div>
						<div className="btn-box mt-5">
							<button
								type="button"
								className="btn btn-primary text-white"
								onClick={() =>
									handleDownloadFile(
										usersSportsbookTransactions?.rows,
										tableColumns
									)
								}
							>
								<span className="me-2">
									{t('downloadAll')} {t('sportsbook')}
								</span>
								<i className="fas fa-download" style={{ color: '#ffffff' }} />
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default React.memo(UsersSportsbookTransactions);
