import React from 'react';
import { Skeleton, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';

const TransactionLoader = () => (
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>
          <Typography textAlign="left">
            <Skeleton />
          </Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="left">
            <Skeleton />
          </Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="center">
            <Skeleton />
          </Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="right">
            <Skeleton />
          </Typography>
        </TableCell>
        <TableCell>
          <Typography textAlign="right">
            <Skeleton />
          </Typography>
        </TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {[ ...Array(10).keys() ].map((item) => (
        <TableRow key={item}>
          <TableCell>
            <Typography textAlign="left">
              <Skeleton />
            </Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="left">
              <Skeleton />
            </Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="center" color="red">
              <Skeleton />
            </Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="right">
              <Skeleton />
            </Typography>
          </TableCell>
          <TableCell>
            <Typography textAlign="right">
              <Skeleton />
            </Typography>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export default TransactionLoader;
