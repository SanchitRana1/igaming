import React from 'react';
import {
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import DataNotFound from '../DataNotFound/DataNotFound';
import TableWrapper from './style';

const CustomTable = ({
  columns = [],
  data = [],
  stickyHeader,
  loading,
  onRowClick,
  isClickable = false,
  onProfileClick,
}) => {
  const { t } = useTranslation();

  return (
    <TableWrapper className="table-wrapper">
      <TableContainer component={Paper}>
        {loading ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: 'auto',
              minHeight: '100px',
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <Table
            stickyHeader={stickyHeader}
            aria-label="custom table"
            className={`${isClickable ? 'rox-clickable' : ''}`}
          >
            <TableHead>
              <TableRow>
                {columns.length > 0 ? (
                  columns.map((column) => (
                    <TableCell key={column.id} align={column?.align || 'left'}>
                      {column.label || '-'}
                    </TableCell>
                  ))
                ) : (
                  <TableCell>No columns available</TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.length > 0 ? (
                data.map((row, index) => (
                  <TableRow key={row} onClick={() => onRowClick && onRowClick(row, index)}>
                    {/* {columns.map((column) => (
                      <TableCell key={column.id} align={column?.align || 'left'}>
                        {row[column.id] ?? '-'}
                      </TableCell>
                    ))} */}
                    {columns.map((column) => {
                      const isPlayerCol = column.id === 'player';

                      return (
                        <TableCell
                          key={column.id}
                          align={column?.align || 'left'}
                          onClick={
                            isPlayerCol
                              ? (e) => {
                                  e.stopPropagation();
                                  if (onProfileClick) {
                                    onProfileClick(index);
                                  }
                                }
                              : undefined
                          }
                          style={isPlayerCol ? { cursor: 'pointer' } : {}}
                        >
                          {row[column.id] ?? '-'}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length || 1} align="center" className="no-data-cell">
                    <DataNotFound label={t('No Data Available')} />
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
