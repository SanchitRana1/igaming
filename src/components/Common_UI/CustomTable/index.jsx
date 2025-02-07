import React from 'react';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import TableWrapper from './style';

const CustomTable = ({ columns = [], data = [], stickyHeader }) => {
  console.log();

  return (
    <TableWrapper className="table-wrapper">
      <TableContainer component={Paper}>
        <Table stickyHeader={stickyHeader} aria-label="custom table">
          <TableHead>
            <TableRow>
              {columns.length > 0 ? (
                columns.map((column) => (
                  <TableCell key={column.field} align={column.align || 'left'}>
                    {column.headerName}
                  </TableCell>
                ))
              ) : (
                <TableCell>No columns available</TableCell>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.length > 0 ? (
              data.map((row) => (
                <TableRow key={row}>
                  {columns.map((column) => (
                    <TableCell key={column.field} align={column.align || 'left'}>
                      {row[column.field] ?? '-'}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length || 1} align="center">
                  No data available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </TableWrapper>
  );
};

export default CustomTable;
