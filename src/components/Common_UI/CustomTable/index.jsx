import React from 'react';
import {
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import TableWrapper from './style';

const CustomTable = ({ columns = [], data = [], stickyHeader, loading }) => {
  console.log();

  return (
    <TableWrapper className="table-wrapper">
      <TableContainer component={Paper}>
        {loading ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: 'auto',
              minHeight: '100px',
            }}
          >
            <CircularProgress />
          </div>
        ) : (
          <Table stickyHeader={stickyHeader} aria-label="custom table">
            <TableHead>
              <TableRow>
                {columns.length > 0 ? (
                  columns.map((column) => (
                    <TableCell key={column.id} align={column?.align || 'left'}>
                      <Stack direction="row">{column.label || '-'}</Stack>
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
                      <TableCell key={column.id} align={column?.align || 'left'}>
                        <Stack direction="row">{row[column.id] ?? '-'}</Stack>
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
        )}
      </TableContainer>
    </TableWrapper>
  );
};

export default CustomTable;
