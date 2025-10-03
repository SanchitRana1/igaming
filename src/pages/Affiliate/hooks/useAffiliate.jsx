/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import {
  Box,
  Typography,
  //  useMediaQuery, useTheme
} from '@mui/material';
// import Decimal from 'decimal.js-light';
// import i18next from 'i18next';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
// import { formatCurrency, toTitleCase } from '../../../../helpers/helper';
// import TimeDisplay from '../components/TimeDisplay';
// import { toTitleCase } from '../../../helpers/helper';
import UserIcon from '../../../assets/icons/User';
import LevelFourIcon from '../../../assets/icons/Level-Four';
import LevelFiveIcon from '../../../assets/icons/Level-Five';
import LevelSixIcon from '../../../assets/icons/Level-Six';
import LevelSevenIcon from '../../../assets/icons/Level-Seven';

const useAffiliate = (affiliateData = [], tab = 0) => {
  // console.log("leaderboardData",leaderboardData)
  const { t } = useTranslation();
  // const theme = useTheme();
  // const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // or your preferred breakpoint

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';

    try {
      // Check if it's already in DD-MM-YYYY format (from the saga)
      if (typeof dateString === 'string' && dateString.match(/^\d{2}-\d{2}-\d{4}$/)) {
        // Convert DD-MM-YYYY to MM/DD/YYYY
        const parts = dateString.split('-');
        const day = parts[0];
        const month = parts[1];
        const year = parts[2];
        return `${month}/${day}/${year}`;
      }

      // Otherwise, try to parse as ISO date
      const date = new Date(dateString);
      if (Number.isNaN(date.getTime())) return 'N/A';

      return date.toLocaleDateString();
    } catch (error) {
      return 'N/A';
    }
  };

  const rankIcons = {
    1: <img src="/assets/images/stock-images/ranking-img-01.webp" alt="icon" />,
    2: <img src="/assets/images/stock-images/ranking-img-02.webp" alt="icon" />,
    3: <img src="/assets/images/stock-images/ranking-img-03.webp" alt="icon" />,
    4: <LevelFourIcon />,
    5: <LevelFiveIcon />,
    6: <LevelSixIcon />,
    7: <LevelSevenIcon />,
  };

  // cloumns and their mappings (common for all)
  const col = useMemo(
    () =>
      tab === 1
        ? [
            { mapTo: 'user_name', col: 'Username', alignment: 'left' },
            { mapTo: 'created_at', col: 'Registered', alignment: 'left' },
            { mapTo: 'referred_code', col: 'Campaign', alignment: 'left' },
            { mapTo: 'wageredAmount', col: 'Wagered', alignment: 'left' },
            { mapTo: 'commissionEarned', col: 'Commission Earned', alignment: 'left' },
          ]
        : [
            { mapTo: 'crypto', col: 'Crypto Currency', alignment: 'left' },
            { mapTo: 'claimed', col: 'Previously Claimed', alignment: 'left' },
            { mapTo: 'claimable', col: 'Claimable', alignment: 'left' },
          ],
    [tab]
  );
  const currencyIcon = '/assets/images/stock-images/dollar-yellow.svg';
  const coinIcon = '/assets/images/stock-images/b-coin.webp';

  const formatCurrencyWithComma = (value) => {
    if (!value) return '';
    // Remove all characters except numbers and decimal
    const cleaned = value.toString().replace(/[^\d.]/g, '');
    const [integerPart, decimalPart] = cleaned.split('.');

    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return decimalPart ? `${formattedInteger}.${decimalPart}` : `${formattedInteger}`;
  };

  const columns = useMemo(
    () =>
      col.map((el) => ({
        id: el?.mapTo?.toLowerCase(),
        label: <Typography textAlign={el?.alignment}>{t(el?.col)}</Typography>,
      })),
    [col, t]
  );
  const data =
    affiliateData?.length &&
    affiliateData?.map((player) => {
      // win amount find from the array bet?.betInfo
      // const betIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('bet'));
      // const betObj = betIndex !== -1 ? bet?.betInfo?.[betIndex] || null : null;
      // bet data find from the array bet?.betInfo
      // const winIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('win'));
      // const winObj = winIndex !== -1 ? bet?.betInfo?.[winIndex] || null : null;
      // console.log("player",player)
      // const multiplierVal = winObj
      //   ? new Decimal(Number(winObj?.amount || 0)).dividedBy(Number(betObj?.amount || 1)).toFixed(2)
      //   : 0;
      // const createdAt = betObj ? betObj?.createdAt : winObj?.createdAt;

      const obj = {};
      col.forEach((el) => {
        let val = '';
        const textColor = '';
        switch (el?.mapTo) {
          case 'rank':
            val = rankIcons[player?.rank] || player?.rank || '';
            break;
          case 'user_name':
            val = player?.user_name || '';
            break;
          case 'created_at':
            val = formatDate(player?.created_at);
            break;
          case 'referred_code':
            val = player?.referred_code || '';
            break;
          case 'wageredAmount': {
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <img src={currencyIcon} alt="currency" />
                <Typography component="span">
                  {formatCurrencyWithComma(Number(player?.wageredAmount || '0.0').toFixed(2))}
                </Typography>
              </Box>
            );
            break;
          }
          case 'commissionEarned': {
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <img src={currencyIcon} alt="currency" />
                <Typography component="span">
                  {formatCurrencyWithComma(Number(player?.commissionEarned || '0.0').toFixed(2))}
                </Typography>
              </Box>
            );
            break;
          }
          case 'wagered': {
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <img src={currencyIcon} alt="currency" />
                <Typography component="span">
                  {formatCurrencyWithComma(Number(player?.total_wager || '0.0').toFixed(2))}
                </Typography>
              </Box>
            );
            break;
          }
          case 'totalXp': {
            val = (
              <Box display="flex" className="xp-box" alignItems="center" gap={0.5}>
                <img src={coinIcon} alt="coin" />
                <Typography component="span">{player?.total_xp}</Typography>
              </Box>
            );
            // textColor = multiplierVal && Number(multiplierVal) >= 1 ? '#72F238' : '';
            // val = <Box className="xp-box">{player?.totalXp || ''}</Box>;
            break;
          }
          // case 'winAmount': {
          //   const amount = winObj?.amount ?? 0;
          //   const wager = betObj?.amount ?? 0;
          //   // const newAmount = multiplierVal === 0 ? wager : (multiplierVal > 0 && multiplierVal < 1) ? (wager - amount ): amount
          //   const newAmount = amount === 0 ? 0 - wager : amount < wager ? amount - wager : amount;
          //   const formattedAmount = formatCurrency(newAmount, newAmount > 0 ? 5 : 2);
          //   val = (
          //     <Box display="flex" alignItems="center" gap={0.5}>
          //       <img src={betObj?.currencySymbol} alt="currency" />
          //       <Typography component="span" style={{ color: multiplierVal >= 1 ? '#72F238' : 'inherit' }}>
          //         {formattedAmount}
          //       </Typography>
          //     </Box>
          //   );
          //   textColor = multiplierVal >= 1 ? '#72F238' : '';
          //   break;
          // }
          default:
            val = player[el?.mapTo] || '-';
        }
        // console.log("val",val)
        obj[el?.mapTo?.toLowerCase()] =
          el?.mapTo === 'user_name' ? (
            <Box className="game-cell" display="flex" gap={1}>
              <Box className="img-box">
                {player?.profile_image ? <img src={player?.profile_image} alt="User Profile" /> : <UserIcon />}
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

  // console.log("data"  ,data)
  return {
    columns,
    data,
    formatCurrencyWithComma,
  };
};

export default useAffiliate;
