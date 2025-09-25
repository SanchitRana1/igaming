/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
import { Box, Typography, useMediaQuery } from '@mui/material';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import { useTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';
import UserIcon from '../../../../assets/icons/User';
import { formatCurrency, oddsConverter } from '../../../../helpers/helper';

const useBets = ({ betData }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const dollarIcon = '/assets/images/stock-images/dollar-yellow.svg';
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // or your preferred breakpoint
  const selectedOddFormate = useSelector((state) => state.sportsbook.setting.selectedOddFormate);
  const col = useMemo(
    () =>
      isMobile
        ? [
            { col: 'Match', alignment: 'left', mapTo: 'matchName' },
            { col: 'Payout', alignment: 'left', mapTo: 'payout' },
          ]
        : [
            { col: 'Match', alignment: 'left', mapTo: 'matchName' },
            { col: 'Player', alignment: 'left', mapTo: 'username' },
            { col: 'Stake', alignment: 'left', mapTo: 'stake' },
            { col: 'Odds', alignment: 'right', mapTo: 'price' },
            { col: 'Time', alignment: 'right', mapTo: 'createdAt' },
          ],
    [isMobile]
  );
  const columns = useMemo(
    () =>
      col.map((el) => ({
        id: el?.col?.toLowerCase(),
        label: <Typography textAlign={el?.alignment}>{t(el?.col)}</Typography>,
      })),
    [col, t]
  );
  const data =
    betData?.length &&
    betData.map((bet) => {
      const obj = {};
      col.forEach((el) => {
        let val = '';
        switch (el.mapTo) {
          case 'matchName':
            val = bet?.matchName || '-';
            break;
          case 'username':
            val = bet?.username || '-';
            break;
          case 'stake': {
            const formattedStake = formatCurrency(bet?.stake, bet?.stake > 0 ? 5 : 2);
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                {/* <img src={bet?.Currency?.symbol} alt="currency" /> */}
                <img src={bet?.Currency?.symbol ? bet?.Currency?.symbol : dollarIcon} alt="Currency" />
                {/* <Typography component="span">{formatCurrency(bet?.stake?.toFixed(2) || '0.00', 5)}</Typography> */}
                <Typography component="span">{formattedStake}</Typography>
              </Box>
            );
            break;
          }
          case 'payout':
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                {/* <img src={bet?.Currency?.symbol} alt="currency" /> */}
                <img src={bet?.Currency?.symbol ? bet?.Currency?.symbol : dollarIcon} alt="Currency" />
                <Typography component="span">
                  {formatCurrency(bet?.possibleWinAmount?.toFixed(2) || '0.00', 5)}
                </Typography>
              </Box>
            );
            break;
          case 'price':
            val = oddsConverter(bet?.price?.toFixed(2), selectedOddFormate) || '0.00';
            break;
          case 'createdAt':
            val = dayjs(bet?.createdAt).format('HH:mm');
            break;
          default:
            val = '-';
        }

        obj[el.col.toLowerCase()] =
          el.mapTo === 'username' || el?.mapTo === 'matchName' ? (
            <Box className="game-cell" display="flex" gap={1}>
              <Box className="img-box">
                {el?.mapTo === 'username' ? (
                  bet?.fullData?.User?.VipTier?.Vip?.imageUrl ? (
                    <img src={bet?.fullData?.User?.VipTier?.Vip?.imageUrl} alt="User" />
                  ) : (
                    <UserIcon />
                  )
                ) : (
                  <img
                    src={
                      el?.mapTo === 'username'
                        ? bet?.fullData?.User?.VipTier?.Vip?.imageUrl
                        : bet?.isMultiple
                          ? 'assets/images/stock-images/table-game-thumbanil.png'
                          : bet?.fullData?.Bets?.[0]?.Sport?.iconUrl ||
                            '/assets/images/stock-images/table-game-thumbanil.png'
                    }
                    alt={el?.mapTo === 'user' ? 'Tier Image' : 'Game Thumbnail'}
                    // style={{ width: '85%', height: '85%' }} // to be edited
                  />
                )}
              </Box>
              <Typography textAlign={el?.alignment}>{val}</Typography>
            </Box>
          ) : (
            <Typography textAlign={el?.alignment}>{val}</Typography>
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
