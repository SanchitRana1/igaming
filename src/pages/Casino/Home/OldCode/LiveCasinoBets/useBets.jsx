/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import Decimal from 'decimal.js-light';
import TimeDisplay from './TimeDisplay';
import { formatCurrency, toTitleCase } from '../../../../helpers/helper';

// common hook for tabular display of bets data on all 3 sections
const useBets = ({ betData }) => {
  const { t } = useTranslation();
  // cloumns and their mappings (common for all)
  const col = useMemo(
    () => [
      { col: 'Game', alignment: 'left', mapTo: 'gameName' },
      { col: 'Player', alignment: 'left', mapTo: 'user' },
      { col: 'Time', alignment: 'right', mapTo: 'createdAt' },
      { col: 'Wager', alignment: 'right', mapTo: 'amounts' },
      { col: 'Multiplier', alignment: 'right', mapTo: 'multiplier' },
      { col: 'Payout', alignment: 'right', mapTo: 'winAmount' },
    ],
    []
  );

  const columns = useMemo(
    () =>
      col.map((el) => ({
        id: el?.col?.toLowerCase(),
        label: <Typography textAlign={el?.alignment}>{t(el?.col)}</Typography>,
      })),
    [col, t]
  );

  // as per data giving it the values and manipulating designs
  const data =
    betData.length &&
    betData?.map((bet) => {
      // win amount find from the array bet?.betInfo
      const betIndex = bet?.betInfo?.findIndex((obj) => obj.actionTypes?.toLowerCase().includes('bet'));
      const betObj = betIndex !== -1 ? bet?.betInfo?.[betIndex] || null : null;
      // bet data find from the array bet?.betInfo
      const winIndex = bet?.betInfo?.findIndex((obj) => obj.actionTypes?.toLowerCase().includes('win'));
      const winObj = winIndex !== -1 ? bet?.betInfo?.[winIndex] || null : null;

      const multiplierVal = winObj
        ? new Decimal(Number(winObj?.amounts || 0)).dividedBy(Number(betObj?.amounts || 1)).toFixed(2)
        : 0;
      const createdAt = betObj ? betObj?.createdAt : winObj?.createdAt;

      const obj = {};
      col.forEach((el) => {
        let val = '';
        let textColor = '';
        switch (el?.mapTo) {
          case 'gameName':
            val = toTitleCase(bet?.gameName?.[i18next?.language]) || '';
            break;
          case 'user':
            val = bet?.username || '';
            break;
          case 'amounts':
            val = betObj?.[el?.mapTo]
              ? `$ ${formatCurrency(betObj?.[el?.mapTo], 2)}` // ${betObj?.currencyCodes || 'USD'}`
              : `$ ${formatCurrency(0, 2)}`; // ${betObj?.currencyCodes || 'USD'}`;
            break;
          case 'multiplier': {
            val = multiplierVal > 0 ? `${multiplierVal}x` : '0.00x';
            textColor = multiplierVal && Number(multiplierVal) > 0 ? '#72F238' : '';
            break;
          }
          case 'winAmount': {
            val = winObj?.amounts
              ? `$ ${formatCurrency(winObj?.amounts, 2)}` // ${betObj?.currencyCodes || 'USD'}`
              : `$ ${formatCurrency(0, 2)}`; // ${betObj?.currencyCodes || 'USD'}`;
            textColor = winObj?.amounts && winObj?.amounts > 0 ? '#72F238' : '';
            break;
          }
          case 'createdAt': {
            val = <TimeDisplay utcTime={createdAt} />;
            break;
          }

          default:
            val = bet[el?.mapTo];
        }
        obj[el?.col?.toLowerCase()] =
          el?.mapTo === 'gameName' || el?.mapTo === 'user' ? (
            <Box className="game-cell">
              <Box className="img-box">
                <img
                  src={
                    el?.mapTo === 'user'
                      ? bet?.tierImage
                      : bet?.uptProviderImage
                        ? bet?.uptProviderImage?.s1
                        : bet?.thumbnailUrl?.s1 || '/assets/images/stock-images/table-game-thumbanil.png'
                  }
                  alt={el?.mapTo === 'user' ? 'Tier Image' : 'Game Thumbnail'}
                />
              </Box>
              <Typography textAlign={el?.alignment}>{val}</Typography>
            </Box>
          ) : (
            <Typography style={{ color: textColor }} textAlign={el?.alignment}>
              {val || '-'}
            </Typography>
          );
      });
      return obj;
    });

  return {
    columns,
    data,
  };
};

export default useBets;
