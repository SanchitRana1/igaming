/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import React from 'react';
import dayjs from 'dayjs';
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { DATE_FORMAT } from '../../../../constants';
import { formatCurrency, toTitleCase } from '../../../../helpers/helper';

const TransactionTable = ({ transactions, t }) => (
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>
          <Typography textAlign="left">{t('TRANSACTION.TRANSACTION_ID')}</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="left">{t('TRANSACTION.MODE')}</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="left">{t('TRANSACTION.DATE')}</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="right">{t('TRANSACTION.AMOUNT')}</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="right">{t('TRANSACTION.NET_DEPOST_FEES')}</Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="center">{t('TRANSACTION.STATUS')}</Typography>
        </TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {transactions.map((item) => (
        <TableRow key={item?.createdAt}>
          <TableCell>
            {/* <Tooltip
              title={<Typography style={{ userSelect: 'text' }}>{item?.transaction?.id || '-'}</Typography>}
            >
              <Typography textAlign="left">
                {item?.transaction?.transactionId ? `${item.transaction.transactionId.substring(0, 15)}...` : '-'}
              </Typography>
            </Tooltip> */}
            <Typography textAlign="left">{item?.transaction?.id || '-'}</Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="left">{item?.transaction?.paymentGatewayName || '-'}</Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="left">{dayjs(item?.createdAt).format(`${DATE_FORMAT} HH:mm:ss`)}</Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="right">{` ${formatCurrency(item?.amount)} ${item?.wallet?.currency?.code || ''}`}</Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="right">{` ${formatCurrency(item?.transaction?.feesTotal)} ${item?.wallet?.currency?.code || ''}`}</Typography>
          </TableCell>
          <TableCell>
            <Typography
              textAlign="center"
              style={{
                color:
                  item?.transaction?.status === 'rejected'
                    ? 'red'
                    : item?.transaction?.status === 'pending'
                      ? '#FFBB4C'
                      : '#0BD580',
              }}
            >
              {toTitleCase(item?.transaction?.status)}
            </Typography>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export default TransactionTable;
