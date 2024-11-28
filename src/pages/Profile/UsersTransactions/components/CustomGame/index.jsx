/* eslint-disable react/prop-types */
import React from 'react';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { useTranslation } from 'react-i18next';
import Loader from 'components/ui-kit/Loader';
import { LOADER_HANDLER_TYPES, TABLE_CELL_TYPE } from 'constants/index';
import { getTranslation } from 'helpers/translations.helpers';

const tableColumns = [
	{
		id: uuidv4(),
		label: getTranslation('gameText'),
		value: 'game',
		key: 'name',
		type: TABLE_CELL_TYPE.object,
	},
	{
		id: uuidv4(),
		label: getTranslation('betId'),
		value: 'betId',
		type: TABLE_CELL_TYPE.text,
	},
	{
		id: uuidv4(),
		label: getTranslation('date'),
		value: 'betCreatedAt',
		type: TABLE_CELL_TYPE.date,
	},
	{
		id: uuidv4(),
		label: getTranslation('bet'),
		value: 'bet',
		type: TABLE_CELL_TYPE.number,
	},
	{
		id: uuidv4(),
		label: getTranslation('win'),
		value: 'win',
		type: TABLE_CELL_TYPE.number,
	},
];

const UsersCustomGameTransactions = (props) => {
	const { handleDownloadFile } = props;
	const { t } = useTranslation();
	const { usersCustomGameTransactions } = useSelector(
		(state) => state.transactions
	);
	const { [LOADER_HANDLER_TYPES.table]: loading } = useSelector(
		(state) => state.loader
	);

	return (
		<div
			className="tab-pane fade"
			id="pills-viva-originals"
			role="tabpanel"
			aria-labelledby="pills-viva-originals-tab"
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
										{usersCustomGameTransactions?.rows?.length > 0 ? (
											usersCustomGameTransactions?.rows?.map((data) => (
												<tr key={data?.betId}>
													<td className="text-center">
														<div className="text-box">
															<span className="text text-uppercase">
																{data?.game?.name}
															</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box">
															<span className="text">{data?.betId}</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box justify-content-start">
															<span className="text">
																{moment
																	.utc(data?.betCreatedAt)
																	.format('DD/MM/YYYY')}{' '}
																{t('at')}{' '}
																{moment
																	.utc(data?.betCreatedAt)
																	.format('h:mm A')}
															</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box">
															<span className="text">{data?.bet}</span>
														</div>
													</td>
													<td className="text-center">
														<div className="text-box">
															<span className="text">{data?.win}</span>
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
										usersCustomGameTransactions?.rows,
										tableColumns
									)
								}
							>
								<span className="me-2">
									{t('downloadAll')} {t('ARCOriginals')}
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

export default React.memo(UsersCustomGameTransactions);
