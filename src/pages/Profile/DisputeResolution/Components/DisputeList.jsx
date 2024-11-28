/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable react/prop-types */
import React, { useEffect, useState } from 'react';
import { Grid, MenuItem, TextField } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Button from 'components/molecules/Button/index';
import {
	LOADER_HANDLER_TYPES,
	TABLE_CELL_TYPE,
	TRANSACTIONS_LIMIT,
} from 'constants/index';
import { getDisputeTicket } from 'redux-thunk/thunk/disputeResolution.thunk';
import Pagination from 'components/ui-kit/Pagination/index';
import Loader from 'components/ui-kit/Loader/index';

import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';

import '../DisputeResolution.scss';
import { DISPUTE_STATUS } from 'constants/profile';
import CustomCollapse from 'components/ui-kit/Collapse/index';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

const tableColumns = [
	{
		id: uuidv4(),
		label: 'Date',
		value: 'createAt',
		type: TABLE_CELL_TYPE.date,
	},
	{
		id: uuidv4(),
		label: 'Subject',
		value: 'subject',
		type: TABLE_CELL_TYPE.text,
	},
	{
		id: uuidv4(),
		label: 'Status',
		value: 'status',
		type: TABLE_CELL_TYPE.object,
	},
	{
		id: uuidv4(),
		label: 'UnRead Message',
		value: 'unread_message_count',
		type: TABLE_CELL_TYPE.object,
	},
	{
		id: uuidv4(),
		label: 'Action',
		value: '',
		type: TABLE_CELL_TYPE.object,
	},
];

const DisputeList = ({ setTabToShow, setId }) => {
	const dispatch = useDispatch();
	const [page, setPage] = useState(1);
	const [open, setOpen] = useState(false);
	const { disputeTicketData, disputeTicketLoading } = useSelector(
		(state) => state.disputeResolution
	);
	const [status, setStatus] = useState('all');
	const [numberOfRecords] = useState(10);

	const [reload, setReload] = useState(false);
	const { t } = useTranslation();
	// console.log(disputeTicketData, 'disputeTicketData');

	useEffect(() => {
		dispatch(
			getDisputeTicket({
				page: page || 0,
				perPage: numberOfRecords || 10,
			})
		);
	}, []);
	const clearFilterData = () => {
		setStatus('all');
		setPage(1);
		setReload((prev) => !prev);
	};

	useEffect(() => {
		dispatch(
			getDisputeTicket({
				page,
				perPage: numberOfRecords,
				status: status === 'all' ? '' : status,
			})
		);
	}, [page, numberOfRecords, status, reload]);

	return (
		<>
			<Grid
				className="title_sub"
				style={{ display: 'flex', justifyContent: 'space-between' }}
			>
				<Grid item xs={12} md={6}>
					<div className="profile-heading ">
						<h4 className="m-0">
							<SupportAgentIcon /> Queries
						</h4>
					</div>
				</Grid>
				<Grid className="Button_cls">
					<Button
						className="btn btn-secondary"
						onClick={() => setTabToShow('create')}
					>
						{' '}
						Create Query
					</Button>
					<Grid item xs={12} md={6} style={{ textAlign: 'right' }}>
						<Button
							variant="outlined"
							onClick={() => setOpen(!open)}
							endIcon={<FilterAltOutlinedIcon />}
							className="btn btn-secondary"
						>
							Filters
						</Button>
					</Grid>
				</Grid>
			</Grid>
			<CustomCollapse open={open}>
				<Grid container spacing={2}>
					<Grid
						item
						xs={12}
						sm={3}
						className="d-flex flex-column transaction-type"
					>
						<label className="form-label text-uppercase" htmlFor="types">
							{t('status')}
							<span className="color-red">&nbsp;*</span>
						</label>
						<TextField
							id="transaction-type"
							variant="outlined"
							select
							value={status}
							onChange={(e) => {
								setStatus(e.target.value);
							}}
							className="nav transaction-tab horizontal-theme-tabs me-3  "
						>
							{DISPUTE_STATUS.map((sts) => (
								<MenuItem value={sts.value}>{sts.label} </MenuItem>
							))}
						</TextField>
					</Grid>
					<Grid xs={12} sm={2} display="flex" justifyContent="end">
						<Button
							onClick={() => clearFilterData()}
							className="btn btn-secondary-outline trans-btn"
						>
							{t('resetButton')}
						</Button>
					</Grid>
				</Grid>
			</CustomCollapse>
			<Grid xs={12}>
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
						{disputeTicketLoading ? (
							<tbody>
								<td colSpan={tableColumns?.length || 4}>
									<Loader variant={LOADER_HANDLER_TYPES.content} />
								</td>
							</tbody>
						) : (
							<tbody>
								{disputeTicketData?.threadTickets?.length > 0 ? (
									disputeTicketData?.threadTickets?.map((data) => (
										<tr key={data.id}>
											<td className="text-center">
												<div className="text-box justify-content-start">
													<span className="text">
														{moment(data?.createAt).format('DD/MM/YYYY')}{' '}
													</span>
												</div>
											</td>
											<td className="text-center td-ellipsis">
												<div className="text-box">
													<span className="icon" />
													<span className="text text-uppercase">
														{data?.subject || ''}
													</span>
												</div>
											</td>

											<td className="text-center">
												<div className="text-box justify-content-end">
													<span className="text text-uppercase">
														{' '}
														{data?.status}
													</span>
												</div>
											</td>
											<td className="text-center">
												<div className="text-box justify-content-end">
													<span className="text text-uppercase">
														{' '}
														{data?.unread_message_count}
													</span>
												</div>
											</td>
											<td className="text-center">
												<div className="text-box justify-content-end d-flex">
													<button
														type="button"
														className="btn btn-primary"
														onClick={() => {
															setTabToShow('details');
															setId(data?.id);
														}}
														disabled={
															![
																'pending',
																'active',
																'in_process',
																'reopened',
																'resolved',
															].includes(data.status)
														}
													>
														{/* <img
																	src="/assets/images/common/red-cross.png"
																	alt="red cross"
																	width={15}
																/> */}
														View
													</button>
												</div>
											</td>
										</tr>
									))
								) : (
									<tr>
										<td colSpan={7} className="text-center text-white">
											{/* {loading ? <Loader variant={LOADER_HANDLER_TYPES.table} /> : 'Data Not Found'} */}
											{t('disputeDataNotFound')}
										</td>
									</tr>
								)}
							</tbody>
						)}
					</table>
				</div>
				{disputeTicketData?.totalPages > 0 && (
					<Pagination
						page={page}
						setPage={setPage}
						limit={TRANSACTIONS_LIMIT}
						dataLength={disputeTicketData?.totalPages}
						totalPages={disputeTicketData?.totalPages}
					/>
				)}
			</Grid>
		</>
	);
};

export default DisputeList;
