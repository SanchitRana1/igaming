/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import React from 'react';
import dayjs from 'dayjs';
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { DATE_FORMAT, FILTER_TRANSACTION_TYPE } from '../../../constants';
import { formatCurrency, toTitleCase } from '../../../helpers/helper';

const TransactionTable = ({ transactions, t }) => (
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>
          <Typography textAlign="left">Game Name</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="left">Date</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="center">Transaction Type</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="right">Amount</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="right">Before Balance</Typography>
        </TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {transactions.map((item) => (
        <TableRow key={item?.createdAt}>
          <TableCell>
            <Typography textAlign="left">{toTitleCase(item?.gameName.en)}</Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="left">{dayjs(item?.createdAt).format(DATE_FORMAT)}</Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="center" className={item?.actionType === 'win' ? 'text-green' : ''} color="red">
              {t(FILTER_TRANSACTION_TYPE[item?.actionType]) || item?.actionType}
            </Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="right">{` ${formatCurrency(item?.actualCurrencyAmount)} ${item?.currencyCode}`}</Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="right">{` ${formatCurrency(item?.beforeBalance)} ${item?.currencyCode}`}</Typography>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export default TransactionTable;
