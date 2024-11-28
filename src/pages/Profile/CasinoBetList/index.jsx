/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useState } from 'react';
import { Grid, Button, MenuItem, TextField } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
// import DatePickerInput from 'components/molecules/DatePicker/DatePicker';
import CasinoOutlinedIcon from '@mui/icons-material/CasinoOutlined';
import moment from 'moment';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import { DesktopDatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";	
import dayjs from 'dayjs';
import InputField from 'components/molecules/Input/InputField';
// import { getUserCasinoTransactions } from 'redux-thunk/thunk/user.thunk';
import {
  CASINO_PAGINATION_LIMIT,
  LOADER_HANDLER_TYPES,
  ROUTE_PATHS,
  TABLE_CELL_TYPE,
} from 'constants/index';
// import { CasinoGreyIcon } from 'components/ui-kit/Icons/iconComponents/CasinoGreyIcon';
import 'react-datepicker/dist/react-datepicker.css';
import { momentAPIDate } from 'helpers/moment.helpers';
import Pagination from 'components/ui-kit/Pagination/index';
import Loader from 'components/ui-kit/Loader/index';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import CustomCollapse from 'components/ui-kit/Collapse/index';
import { getCasinoTransactionStart } from '../../../redux-saga/redux/casino/index';

const tableColumns = [
  {
    id: uuidv4(),
    label: 'Bet Id',
    value: 'roundId',
    type: TABLE_CELL_TYPE.text
  },
  {
    id: uuidv4(),
    label: 'Date',
    value: 'createdAt',
    type: TABLE_CELL_TYPE.date,
  },
  {
    id: uuidv4(),
    label: 'Game',
    value: 'game',
    // key: 'userName',
    type: TABLE_CELL_TYPE.text,
  },
  {
    id: uuidv4(),
    label: 'Transaction Type',
    value: 'type',
    // key: 'userName',
    type: TABLE_CELL_TYPE.text,
  },
  {
    id: uuidv4(),
    label: 'Amount',
    value: 'amount',
    // key: 'amount',
    type: TABLE_CELL_TYPE.object,
  },
  // {
  // 	id: uuidv4(),
  // 	label: 'Bet Type',
  // 	value: '',
  // 	// key: 'userName',
  // 	type: TABLE_CELL_TYPE.text,
  // },
  {
    id: uuidv4(),
    label: 'Before balance',
    value: 'beforeBalance',
    type: TABLE_CELL_TYPE.object,
  },
  {
    id: uuidv4(),
    label: 'Currency',
    value: 'currencyCode',
    type: TABLE_CELL_TYPE.object,
  },
];

const CasinoBetList = () => {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();
  const { t } = useTranslation();
  const { pathname } = useLocation();

  const dateObj = new Date();
  const initialEndDate = dateObj.setUTCHours(0, 0, 0, 0);
  const initialStartDate = dateObj.setDate(dateObj.getDate() - 30);
  const [date, setDate] = useState({
    startDate: new Date(initialStartDate),
    endDate: new Date(initialEndDate),
  });
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [transactionType, setTransactionType] = useState('All');
  const [currencyType, setCurrencyType] = useState('all');
  const clearFilterData = () => {
    setCurrencyType('all');
    setTransactionType('All');
    setDate({
      startDate: new Date(initialStartDate),
      endDate: new Date(initialEndDate),
    });
    setPage(1);
  };
  const filterData = (type) => {
    setPage(1);
    setTransactionType(type);
  };

  useEffect(() => {
    dispatch(
      getCasinoTransactionStart({
        limit: CASINO_PAGINATION_LIMIT,
        pageNo: page,
        startDate: momentAPIDate(date.startDate),
        endDate: momentAPIDate(date.endDate),
        actionType: transactionType || "All",
        currencyId: currencyType === 'all' ? '' : currencyType,
      })
    );
  }, [date, page, currencyType, transactionType]);



  const { casinoTransactionLoading, casinoTransactionData } = useSelector((state) => state.sportbook.casino)

  const transactions = casinoTransactionData?.casinoTransaction?.rows;



  return (
    <div
      className={`tab-pane fade ${pathname === ROUTE_PATHS.CASINO_BET ? 'show active' : ''
        }`}
      id="v-pills-casino-bet-history"
      role="tabpanel"
      aria-labelledby="v-pills-casino-bet-history-tab"
    >
      <div className="profile-card-wrap ">
        <Grid container>
          <Grid item xs={12} md={6}>
            <div className="profile-heading mb-3">
              <h4 className="mt-0 mb-4">
                <CasinoOutlinedIcon /> {t('casinoTransactions')}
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
                showYearDropdown
                startDate={date.startDate}
                maxDate={initialEndDate}
                minDate={date.startDate}
                placeholder={t('End Date')}
              /> */}
            </Grid>

            <Grid
              item
              xs={12}
              sm={3}
              className="d-flex flex-column transaction-type"
            >
              <label className="form-label text-uppercase" htmlFor="types">
                {t('Transaction')}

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
                <MenuItem value="All">{t('All')} </MenuItem>
                <MenuItem value="Credit">{t('CREDIT')} </MenuItem>
                <MenuItem value="Debit">{t('DEBIT')}</MenuItem>
                <MenuItem value="Rollback">{t('ROLLBACK')}</MenuItem>
              </TextField>
            </Grid>
            <Grid  xs={12}   sm={3} display="flex" justifyContent="end">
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
              {casinoTransactionLoading ? (
                <tbody>
                  <td colSpan={tableColumns?.length || 4}>
                    <Loader variant={LOADER_HANDLER_TYPES.content} />
                  </td>
                </tbody>
              ) : (
                <tbody>
                  {transactions?.length > 0 ? (
                    transactions?.map((data) => (
                      <tr key={data?.transactionId}>
                         <td className="text-center">
                          <div className="text-box">
                            <span className="icon" />
                            <span className="text">
                              {data?.roundId || "--"}
                            </span>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="text-box justify-content-start">
                            <span className="icon" />
                            <span className="text">
                              {moment
                                .utc(data?.createdAt)
                                .local()
                                .format('DD/MM/YYYY')}{' '}
                              at{' '}
                              {moment
                                .utc(data?.createdAt)
                                .local()
                                .format('h:mm A')}
                            </span>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="text-box">
                            <span className="icon" />
                            <span className="text">
                              {data?.gameDetails?.name?.en}
                            </span>
                          </div>
                        </td>
                        <td>
                          <span className="text text-uppercase">
                            {data?.actionType}
                          </span>
                        </td>
                        <td className="text-center">
                          <div className="text-box justify-content-end">
                            <span className="text text-uppercase">
                          {data?.amount ? `CA$ ${parseFloat(data?.amount).toFixed(2)}` : '-'}
                            </span>
                            <span className="icon" />
                          </div>
                        </td>
                        {/* <td className="text-center">
													<div className="text-box">
														<span className="text text-uppercase">
															{data?.wallet?.currency?.type || '-'}
														</span>
													</div>
												</td> */}

                        <td className="text-center">
                          <div className="text-box justify-content-end">
                            <span className="text text-capitalize">
                            CA$ {data?.beforeBalance ? `${parseFloat(data?.beforeBalance).toFixed(2)}` : '-'}
                            </span>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="text-box justify-content-end">
                            <span className="text text-capitalize">
                              {data?.currencyCode}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="text-center text-white">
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
              limit={CASINO_PAGINATION_LIMIT}
              dataLength={transactions?.length}
              totalPages={
                casinoTransactionData.casinoTransaction.count /
                CASINO_PAGINATION_LIMIT
              }
            />
          )}
        </Grid>
      </div>
    </div>
  );
};

export default CasinoBetList;
