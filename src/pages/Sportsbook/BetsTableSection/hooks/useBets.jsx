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
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';

const useBets = ({ betData, hidePlayerColumn = false }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const dollarIcon = '/assets/images/stock-images/dollar-yellow.svg';
  const anonymous = '/assets/images/svg-images/anonymous.svg';
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const selectedOddFormate = useSelector((state) => state.sportsbook.setting.selectedOddFormate);

  const col = useMemo(
    () =>
      isMobile
        ? [
            { col: 'betsDetails.match', alignment: 'left', mapTo: 'matchName' },
            { col: 'betsDetails.stake', alignment: 'left', mapTo: 'stake' },
          ]
        : [
            { col: 'betsDetails.match', alignment: 'left', mapTo: 'matchName' },

            ...(hidePlayerColumn ? [] : [{ col: 'betsDetails.player', alignment: 'left', mapTo: 'username' }]),
            { col: 'betsDetails.stake', alignment: 'left', mapTo: 'stake' },
            { col: 'betsDetails.odds', alignment: 'right', mapTo: 'price' },
            { col: 'betsDetails.time', alignment: 'right', mapTo: 'createdAt' },
          ],
    [isMobile, hidePlayerColumn]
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
            if (bet?.isPrivate) {
              val = (
                <CustomTooltip title={t('hidden')} placement="top">
                  <Box sx={{ display: 'inline-block' }}>
                    <Typography
                      component="span"
                      style={{
                        userSelect: 'none',
                        cursor: 'not-allowed',
                        fontStyle: 'italic',
                        color: theme.palette.coolGrey.main,
                      }}
                    >
                      {t('hidden')}
                    </Typography>
                  </Box>
                </CustomTooltip>
              );
            } else {
              val = bet?.username || '-';
            }
            break;
          case 'stake': {
            const formattedStake = formatCurrency(bet?.stake, bet?.stake > 0 ? 5 : 2);
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <img src={bet?.Currency?.symbol ? bet?.Currency?.symbol : dollarIcon} alt="Currency" />
                <Typography component="span">{formattedStake}</Typography>
              </Box>
            );
            break;
          }
          case 'payout':
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <img src={bet?.Currency?.symbol ? bet?.Currency?.symbol : dollarIcon} alt="Currency" />
                <Typography component="span">
                  {formatCurrency(bet?.possibleWinAmount?.toFixed(2) || '0.00', 5)}
                </Typography>
              </Box>
            );
            break;
          case 'price':
            val = oddsConverter((bet?.multiPrice || bet?.price)?.toFixed(2), selectedOddFormate) || '0.00';
            break;
          case 'createdAt':
            val = dayjs(bet?.createdAt).format('HH:mm');
            break;
          default:
            val = '-';
        }

        obj[el.col.toLowerCase()] =
          el.mapTo === 'username' || el?.mapTo === 'matchName' ? (
            <Box
              className="game-cell"
              display="flex"
              gap={1}
              onClick={el?.mapTo === 'username' && bet?.isPrivate ? (e) => e.stopPropagation() : undefined}
            >
              <Box className="img-box">
                {el?.mapTo === 'username' ? (
                  bet?.isPrivate ? (
                    <img src={anonymous} alt="anonymous" />
                  ) : bet?.fullData?.User?.VipTier?.Vip?.imageUrl ? (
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
                          ? '/assets/images/svg-images/connection.svg'
                          : bet?.fullData?.Bets?.[0]?.Sport?.iconUrl ||
                            '/assets/images/svg-images/table-game-thumbanil.svg'
                    }
                    alt={el?.mapTo === 'user' ? 'Tier Image' : 'Game Thumbnail'}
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
