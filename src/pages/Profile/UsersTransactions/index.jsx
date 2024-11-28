/* eslint-disable jsx-a11y/control-has-associated-label */
/* eslint-disable no-unsafe-optional-chaining */
import React, { useEffect, useState } from 'react';
import { Grid, Button, TextField, MenuItem, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";	
import dayjs from 'dayjs';
import InputField from 'components/molecules/Input/InputField';
import {
  LOADER_HANDLER_TYPES,
  ROUTE_PATHS,
  TABLE_CELL_TYPE,
  TRANSACTIONS_LIMIT,
} from 'constants/index';
import './UsersTransactions.scss';
import 'react-datepicker/dist/react-datepicker.css';
import { momentAPIDate } from 'helpers/moment.helpers';
import Pagination from 'components/ui-kit/Pagination/index';
import Loader from 'components/ui-kit/Loader/index';
import PropTypes from 'prop-types';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import CustomCollapse from 'components/ui-kit/Collapse/index';
import { MonetizationOn } from "@mui/icons-material/index";
import { getUserTransactionStart } from '../../../redux-saga/redux/userProfile/index';

const tableColumns = [
  {
    id: uuidv4(),
    label: "Id",
    value: "transactionId",
    type: TABLE_CELL_TYPE.text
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
    label: 'Transaction Type',
    value: 'transactionType',
    key: 'userName',
    type: TABLE_CELL_TYPE.text,
  },
  {
    id: uuidv4(),
    label: 'Status',
    value: 'status',
    type: TABLE_CELL_TYPE.text,
  },
  {
    id: uuidv4(),
    label: 'Date',
    value: 'createdAt',
    type: TABLE_CELL_TYPE.date,
  },
];

const UsersTransactions = () => {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { userTransactionData, userTransactionLoading } = useSelector((state) => state.sportbook.userProfile)
  const transactions = userTransactionData?.transactionList;

  // const [transactionType, setTransactionType] = useState('all');
  const [currencyType, setCurrencyType] = useState('all');
  const [purposeType, setPurposeType] = useState("all");
  // eslint-disable-next-line no-unused-vars
  const [numberOfRecords, setNumberOfRecords] = useState(10);
  const dateObj = new Date();
  const initialEndDate = dateObj.setDate(dateObj.getDate());
  const initialStartDate = dateObj.setDate(dateObj.getDate() - 30);
  const [date, setDate] = useState({
    startDate: new Date(initialStartDate),
    endDate: new Date(initialEndDate),
  });
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);

  const payload = {
    startDate: momentAPIDate(date.startDate),
    endDate: momentAPIDate(date.endDate ),
    limit: numberOfRecords || 10,
    page: page || 0,
  };
  
  if (purposeType && purposeType !== "all") {
    payload.transactionType = purposeType;
    payload.page = 1;
  }


  const purposeFilterData = (type) => {
    setPurposeType(type);
    setPage(1);
  };

  const clearFilterData = () => {
    // setTransactionType('all');
    setCurrencyType('all');
    setPurposeType('all');
    setDate({
      startDate: new Date(initialStartDate),
      endDate: new Date(initialEndDate),
    });
    setPage(1);
  };

  


  useEffect(() => {
    dispatch(
      getUserTransactionStart(payload)
    );
  }, [date, page, currencyType, purposeType, numberOfRecords]);



  return (
    <div
      className={`tab-pane fade ${pathname === ROUTE_PATHS.TRANSACTIONS ? 'show active' : ''
        }`}
      id="v-pills-transaction"
      role="tabpanel"
      aria-labelledby="v-pills-transaction-tab"
    >
      <div className="profile-card-wrap">
        {/* <h1 className='section-heading'> {t('accountMenuTransactions')}</h1> */}
        <Grid container spacing={2} style={{ marginBottom: 10 }}>
          <Grid item md={6} xs={12}>
            <div className="profile-heading mb-3">
              <h4 className="m-0">
                <MonetizationOn /> {t('accountMenuTransactions')}
              </h4>
            </div>
          </Grid>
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
        <CustomCollapse open={open}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={3} className="d-flex flex-column">
              <label htmlFor="DOB" className="form-label text-uppercase">
                {t('Start Date')}
                <span className="color-red">&nbsp;*</span>
              </label>
              <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={i18n?.language || "en"}>
                <DesktopDatePicker
                  id="start-date"
                  value={dayjs(date.startDate)}
                  onChange={(data) =>{
                    setDate((prevState) => ({ ...prevState, startDate: new Date(data) }))
                  }
                  }
                  renderInput={(params) => {
                    const { inputProps } = params;
                    inputProps.placeholder = t("TRANSACTIONS.FROM_DATE");

                    return (
                      <div >
                        <InputField
                          // eslint-disable-next-line react/jsx-props-no-spreading
                          className="form-control shadow-none" {...params} />
                      </div>
                    );
                  }}
                  disablePast={false}
                  disableFuture
                  slotProps={{
                    layout: {
                      sx: {
                        backgroundColor: '#121C27',
                      }
                    },
                    textField: {
                      sx: { backgroundColor: '#121C27' }
                    }
                  }}
                />
              </LocalizationProvider>
              {/* <DatePickerInput
                className="form-control shadow-none"
                selected={date.startDate}
                showYearDropdown
                handleDateChange={(data) =>
                  setDate((prevState) => ({ ...prevState, startDate: data }))
                }
                selectsStart
                maxDate={initialEndDate}
                // minDate={initialStartDate}
                placeholder={t('inputsStart')}
              /> */}
            </Grid>
            <Grid item xs={12} sm={3} className="d-flex flex-column">
              <label htmlFor="End Date" className="form-label text-uppercase">
                {t('End Date')}
                <span className="color-red">&nbsp;*</span>
              </label>
              <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale={i18n?.language || "en"}>
                <DesktopDatePicker
                  id="start-date"
                  value={dayjs(date.endDate)}
                  onChange={(data) =>{
                    setDate((prevState) => ({ ...prevState, endDate: new Date(data) }))
                  }
                  }
                  renderInput={(params) => {
                    const { inputProps } = params;
                    inputProps.placeholder = t("TRANSACTIONS.FROM_DATE");

                    return (
                      <div >
                        <InputField
                          // eslint-disable-next-line react/jsx-props-no-spreading
                          className="form-control shadow-none" {...params} />
                      </div>
                    );
                  }}
                  disablePast={false}
                  disableFuture
                  slotProps={{
                    layout: {
                      sx: {
                        backgroundColor: '#121C27',
                      }
                    },
                    textField: {
                      sx: { backgroundColor: '#121C27' }
                    }
                  }}
                />
              </LocalizationProvider>
              {/* <DatePickerInput
                className="form-control shadow-none "
                selected={date.endDate}
                handleDateChange={(data) =>
                  setDate((prevState) => ({ ...prevState, endDate: data }))
                }
                // disableFuture
                showYearDropdown
                startDate={date.startDate}
                maxDate={initialEndDate}
                minDate={initialStartDate}
                placeholder={t('End Date')}
              /> */}
            </Grid>
            {/* <Grid
							item
							xs={12}
							sm={3}
							className="d-flex flex-column transaction-type"
						>
							<label className="form-label text-uppercase" htmlFor="types">
								{t('Types')}
								<span className="color-red">&nbsp;*</span>
							</label>
							<TextField
								id="transaction-type"
								variant="outlined"
								select
								value={transactionType}
								onChange={(e) => {
									filterData(e.target.value);
								}}
								className="nav transaction-tab horizontal-theme-tabs"
							>
								<MenuItem value="all">{t('all')} </MenuItem>
								<MenuItem value="Deposit">{t('credit')}</MenuItem>
								<MenuItem value="Withdraw">{t('debit')}</MenuItem>
							</TextField>
						</Grid> */}
            <Grid
              item
              xs={12}
              sm={3}
              className="d-flex flex-column transaction-type transaction-mobile"
            >
              <label className="form-label text-uppercase" htmlFor="types">
                {t('Transaction')}

                <span className="color-red">&nbsp;*</span>
              </label>
              <TextField
                id="transaction-type"
                variant="outlined"
                select
                value={purposeType}
                onChange={(e) => {
                  purposeFilterData(e.target.value);
                }}
                className="nav transaction-tab horizontal-theme-tabs "
              >
                <MenuItem value="all">{t('all')} </MenuItem>
                <MenuItem value="0">{t('DEPOSIT')} </MenuItem>
                <MenuItem value="1">{t('WITHDRAW')}</MenuItem>
                <MenuItem value="3">{t('ADMIN DEPOSIT')}</MenuItem>
                <MenuItem value="4">{t('ADMIN WITHDRAW')}</MenuItem>
                <MenuItem value="12">{t('DEPOSIT BONUS')}</MenuItem>
                <MenuItem value="19">{t('JOINING BONUS')}</MenuItem>
              </TextField>
            </Grid>
            {/* <Grid
              item
              xs={12}
              sm={3}
              className="d-flex flex-column transaction-type"
            >
              <label className="form-label text-uppercase" htmlFor="types">
                {t('currencyTypes')}

                <span className="color-red">&nbsp;*</span>
              </label>
              <TextField
                id="transaction-type"
                variant="outlined"
                select
                value={currencyType}
                onChange={(e) => {
                  currencyFilterData(e.target.value);
                }}
                className="nav transaction-tab horizontal-theme-tabs"
              >
                {formattedCurrencies.map((item) => (
                  <MenuItem value={item.id}>{item.name} </MenuItem>
                ))}
              </TextField>
            </Grid> */}
            <Grid xs={12} sm={3}  display="flex" justifyContent="end">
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
          <div className={`${"table-responsive"} ${"table-container"}`}>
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
              {userTransactionLoading ? (
                <tbody>
                  <td colSpan={tableColumns?.length || 4}>
                    <Loader variant={LOADER_HANDLER_TYPES.content} />
                  </td>
                </tbody>
              ) : (
                <tbody>
                  {transactions?.length > 0 ? (
                    transactions?.map((data) => (
                      <UsersTransactionsRow data={data} />
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center text-white">
                        {/* {loading ? <Loader variant={LOADER_HANDLER_TYPES.table} /> : 'Data Not Found'} */}
                        {t('dataNotFound')}
                      </td>
                    </tr>
                  )}
                </tbody>
              )}
            </table>
          </div>
          {transactions?.length > 0 && (
            <Pagination
              page={page}
              setPage={setPage}
              limit={TRANSACTIONS_LIMIT}
              dataLength={transactions?.length}
              totalPages={userTransactionData?.totalPage}
            />
          )}
        </Grid>
      </div>
    </div>
  );
};

const UsersTransactionsRow = ({ data }) => {
  const [copyText, setCopyText] = useState("Copy")
  const { t } = useTranslation();
  return (
    <tr key={data?.transactionId}>
      <td className="text-center">
        <div className="text-box d-flex-row justify-content-start">
          <Tooltip title={data?.transactionId}  placement="left">
          <span className="text">
              {data?.transactionId ? `${data?.transactionId?.substring(0, 10)}...`: '--'}
          </span>
          </Tooltip>
          {data?.transactionId && <Button onClick={()=> {
               navigator.clipboard.writeText(data?.transactionId)
               setCopyText('Copied')
               setTimeout(()=> setCopyText('Copy'), 1000)
            }}>
              {copyText}
            </Button>}
        </div>
      </td>

      <td className="text-center">
        <div className="text-box">
          <span className="text">
            {data?.amount ? `CA$ ${parseFloat(data.amount).toFixed(2)}` : '-'}

          </span>
        </div>
      </td>
      {/* <td className="text-center">
        <div className="text-box">
        <span className="icon" />
        <span className="text text-uppercase">
        {!data?.ledger?.fromWalletId ? (
          <span className="text-green">Credit</span>
          ) : (
            <span className="text-red">Debit</span>
            )}
            </span>
            </div>
            </td> */}
      <td className="text-center">
        <div className="text-box justify-content-end">
          <span className="text text-uppercase">
            {
            (data?.transactionType === 0 && "Deposit") ||
            (data?.transactionType === 1 && "Withdraw") ||
            (data?.transactionType === 3 && "Admin Deposit") ||
            (data?.transactionType === 4 && "Admin Withdraw") ||
            (data?.transactionType === 12 && "Deposit Bonus") ||
            (data?.transactionType === 19 && "Joining Bonus")
            }
          </span>
          <span className="icon" />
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
        <div className="text-box justify-content-start">
          <span className="icon" />
          <span className="text">
            {moment.utc(data?.createdAt).local().format('DD/MM/YYYY')} {t('at')}{' '}
            {moment.utc(data?.createdAt).local().format('h:mm A')}
          </span>
        </div>
      </td>
    </tr>
  );
};

// const UsersTransactionsFilters = () => <></>;

UsersTransactionsRow.propTypes = {
  data: PropTypes.shape({
    transactionId: PropTypes.number.isRequired,
    createdAt: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.instanceOf(Date),
    ]).isRequired,
    ledger: PropTypes.shape({
      type: PropTypes.string.isRequired,
      purpose: PropTypes.string.isRequired,
      currencyId: PropTypes.number.isRequired,
      amount: PropTypes.number.isRequired,
      fromWalletId: PropTypes.string,
      currency: PropTypes.shape({
        code: PropTypes.string,
      }),
    }).isRequired,
    status: PropTypes.string.isRequired,
  }).isRequired,
};

export default UsersTransactions;
