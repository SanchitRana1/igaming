import React from 'react';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useTranslation } from 'react-i18next';
import DataNotFound from '../DataNotFound/DataNotFound';
import TableWrapper from './style';
import CustomSkeleton from '../CustomSkeleton';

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
        <Table
          stickyHeader={stickyHeader}
          aria-label="custom table"
          className={`${isClickable && !loading ? 'rox-clickable' : ''}`}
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
            {loading === true &&
              // show skeletons only when loading is explicitly true
              [...Array(10)].map((_, rowIndex) => (
                <TableRow key={`skeleton-${rowIndex}`}>
                  {(columns.length > 0 ? columns : [{ id: 'skeleton' }]).map((column, colIndex) => (
                    <TableCell key={`skeleton-cell-${rowIndex}-${colIndex}`}>
                      <CustomSkeleton height="1.23rem" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            {loading === false &&
              (data.length > 0 ? (
                data.map((row, index) => {
                  const rowKey = `row-${index}`;

                  return (
                    <TableRow key={rowKey} onClick={() => onRowClick && onRowClick(row, index)}>
                      {/* {columns.map((column) => (
                      <TableCell key={column.id} align={column?.align || 'left'}>
                        {row[column.id] ?? '-'}
                      </TableCell>
                    ))} */}
                      {columns.map((column, colIndex) => {
                        const mapToLower = (column?.mapTo || '').toString().toLowerCase();
                        const idLower = (column.id || '').toString().toLowerCase();
                        const isPlayerCol =
                          mapToLower === 'user' ||
                          idLower === 'player' ||
                          idLower.endsWith('.player') ||
                          idLower.includes('.player');

                        const cellKey = column.id || `col-${colIndex}`;

                        return (
                          <TableCell
                            key={cellKey}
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
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length || 1} align="center" className="no-data-cell">
                    <DataNotFound label={t('noDataAvailable')} />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
    </TableWrapper>
  );
};

export default CustomTable;
