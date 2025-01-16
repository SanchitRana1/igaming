/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useTheme } from '@emotion/react';
import { Paper, Skeleton, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import CustomTableWrapper from '../../../../components/common-ui/CustomTable/style';
import NoDataFound from '../../../../components/common-ui/NoDataFound';

const CasinoTable = ({ columnsInput, dataInput, loading, currentTab }) => {
  const theme = useTheme();
  const { newMsgByWS, highrollerBetsValuesChanged, luckyBetsValuesChanged, myBetsValuesChanged } = useSelector(
    (state) => state.casino.casinoBets
  );
  const [animated, setAnimated] = useState(false);

  // Effect to trigger animation when inputs change
  useEffect(() => {
    const isActiveTabChanged =
      currentTab === 'allbets' ||
      (currentTab === 'highroller' && highrollerBetsValuesChanged) ||
      (currentTab === 'luckybets' && luckyBetsValuesChanged) ||
      (currentTab === 'mybets' && myBetsValuesChanged);

    if (!loading && dataInput?.length && newMsgByWS && isActiveTabChanged) setAnimated(true);
    const timer = setTimeout(() => {
      setAnimated(false);
    }, 1000); // Reset animation after 1 second
    return () => clearTimeout(timer);
  }, [
    newMsgByWS,
    highrollerBetsValuesChanged,
    luckyBetsValuesChanged,
    myBetsValuesChanged,
    currentTab,
    loading,
    dataInput,
  ]);

  return (
    <CustomTableWrapper theme={theme} component={Paper} className="bets-table-wrap">
      {/* eslint-disable-next-line template-curly-spacing */}
      <Table className="animated-table">
        <TableHead>
          <TableRow>
            {columnsInput?.map((column) => (
              <TableCell key={column.id}>{column.label}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            // eslint-disable-next-line array-bracket-spacing
            [...Array(10).keys()].map((item) => (
              <TableRow key={item}>
                {columnsInput?.map((column) => (
                  <TableCell key={column.id}>
                    <Typography textAlign="left">
                      <Skeleton />
                    </Typography>
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : dataInput?.length ? (
            dataInput?.map((row, rowIndex) => (
              // eslint-disable-next-line react/no-array-index-key
              <TableRow key={rowIndex} className={animated ? 'table-animation' : ''}>
                {columnsInput?.map((column) => (
                  <TableCell key={column.id}>{row[column.id]}</TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className={animated ? 'table-animation' : ''}>
              <TableCell colSpan={columnsInput?.length}>
                <NoDataFound />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </CustomTableWrapper>
  );
};

export default CasinoTable;
