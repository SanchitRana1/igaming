/* eslint-disable react/prop-types */
import React from 'react';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import Loader from 'components/ui-kit/Loader';
import { LOADER_HANDLER_TYPES, TABLE_CELL_TYPE } from 'constants/index';

const tableColumns = [
	{
		id: uuidv4(),
		label: 'Date',
		value: 'createdAt',
		type: TABLE_CELL_TYPE.date,
	},
	{
		id: uuidv4(),
		label: 'Transaction Id',
		value: 'transactionId',
		key: 'userName',
		type: TABLE_CELL_TYPE.text,
	},
	{
		id: uuidv4(),
		label: 'Amount',
		value: 'targetWallet',
		key: 'amount',
		type: TABLE_CELL_TYPE.object,
	},
	{
		id: uuidv4(),
		label: 'Status',
		value: 'status',
		type: TABLE_CELL_TYPE.text,
	},
	{
		id: uuidv4(),
		label: 'Payment Method',
		value: 'paymentMethod',
		type: TABLE_CELL_TYPE.text,
	},
];

const UsersWithdrawTransactions = (props) => {
	const { handleDownloadFile } = props;
	const { withdrawTransactions } = useSelector((state) => state.transactions);
	const { [LOADER_HANDLER_TYPES.table]: loading } = useSelector(
		(state) => state.loader
	);

	return (
		<div
			className="tab-pane fade"
			id="pills-withdrawals"
			role="tabpanel"
			aria-labelledby="pills-withdrawals-tab"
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
										{withdrawTransactions?.rows?.length > 0 ? (
											withdrawTransactions?.rows?.map((data) => (
												<tr key={data?.transactionId}>
													<td className="text-center">
														<div className="text-box justify-content-start">
															<span className="icon" />
															<span className="text">
																{moment
																	.utc(data?.createdAt)
																	.format('DD/MM/YYYY')}{' '}
																at{' '}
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
															<span className="text">
																{data?.targetWallet?.amount}
															</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box justify-content-end">
															<span className="text text-uppercase">
																{data?.status}
															</span>
															<span className="icon" />
														</div>
													</td>
													<td className="text-center">
														<div className="text-box justify-content-end">
															<span className="text text-uppercase">
																{data?.paymentMethod}
															</span>
														</div>
													</td>
												</tr>
											))
										) : (
											<tr>
												<td colSpan={5} className="text-center text-white">
													{loading ? (
														<Loader variant={LOADER_HANDLER_TYPES.table} />
													) : (
														'Data Not Found'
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
									handleDownloadFile(withdrawTransactions?.rows, tableColumns)
								}
							>
								<span className="me-2">Download All Withdrawals</span>
								<i className="fas fa-download" style={{ color: '#ffffff' }} />
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default React.memo(UsersWithdrawTransactions);
