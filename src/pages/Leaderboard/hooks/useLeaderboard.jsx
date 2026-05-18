/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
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
import LevelEightIcon from '../../../assets/icons/Level-Eight';
import LevelNineIcon from '../../../assets/icons/Level-Nine';
import LevelTenIcon from '../../../assets/icons/Level-Ten';

const useLeaderboard = ({ leaderboardData }) => {
  // console.log("leaderboardData",leaderboardData)
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // or your preferred breakpoint

  const rankIcons = {
    1: <img src="/assets/images/stock-images/ranking-img-01.webp" alt="icon" />,
    2: <img src="/assets/images/stock-images/ranking-img-02.webp" alt="icon" />,
    3: <img src="/assets/images/stock-images/ranking-img-03.webp" alt="icon" />,
    4: <LevelFourIcon />,
    5: <LevelFiveIcon />,
    6: <LevelSixIcon />,
    7: <LevelSevenIcon />,
    8: <LevelEightIcon />,
    9: <LevelNineIcon />,
    10: <LevelTenIcon />,
  };

  const col = useMemo(
    () =>
      isMobile
        ? [
            { mapTo: 'rank', col: t('rank'), alignment: 'left' },
            { mapTo: 'user', col: t('user'), alignment: 'left' },
            // { mapTo: 'wagered', col: 'Wagered', alignment: 'left' },
            { mapTo: 'totalXp', col: t('points'), alignment: 'left' },
          ]
        : [
            { mapTo: 'rank', col: t('rank'), alignment: 'left' },
            { mapTo: 'user', col: t('user'), alignment: 'left' },
            // { mapTo: 'wagered', col: 'Wagered', alignment: 'left' },
            { mapTo: 'totalXp', col: t('xp'), alignment: 'left' },
          ],
    [isMobile]
  );
  // cloumns and their mappings (common for all)
  // const col = useMemo(() => [
  //   { mapTo: 'rank', col: 'Rank', alignment: 'left' },
  //   { mapTo: 'user', col: 'User', alignment: 'left' },
  //   { mapTo: 'wagered', col: 'Wagered', alignment: 'left' },
  //   { mapTo: 'totalXp', col: 'XP', alignment: 'left' },
  // ]);
  const currencyIcon = '/assets/images/stock-images/dollar-yellow.svg';
  // const coinIcon = '/assets/images/stock-images/b-coin.webp';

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
        id: el?.col?.toLowerCase(),
        label: <Typography textAlign={el?.alignment}>{t(el?.col)}</Typography>,
      })),
    [col, t]
  );
  const data =
    leaderboardData?.length &&
    leaderboardData?.slice(0, 10)?.map((player) => {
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
            val = <Box className="rant-icon-box">{rankIcons[player?.rank] || player?.rank || ''}</Box>;
            // val = rankIcons[player?.rank] || player?.rank || '';
            break;
          case 'user':
            if (player?.isprivate) {
              val = (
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
                    Hidden
                  </Typography>
                </Box>
              );
            } else {
              val = player?.user_name || '';
            }
            break;
          case 'wagered': {
            // const formatedAmount = betObj?.[el.mapTo] ?? 0;

            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <img src={currencyIcon} alt="currency" />
                <Typography component="span">
                  {formatCurrencyWithComma(Number(player?.total_wager).toFixed(2)) || '0.00'}
                </Typography>
              </Box>
            );
            // val = player?.totalXp || '';
            break;
          }
          case 'totalXp': {
            val = (
              <Box alignItems="center" gap={0.5}>
                {/* <span>XP :</span> */}
                <Typography component="span">{formatCurrencyWithComma(Number(player?.total_xp)) || '0'}</Typography>
              </Box>
              // <Box display="flex" className="xp-box" alignItems="center" gap={0.5}>
              //   <img src={coinIcon} alt="coin" />
              //   <Typography component="span">{player?.total_xp}</Typography>
              // </Box>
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
            val = '123';
        }
        obj[el?.col?.toLowerCase()] =
          el?.mapTo === 'user' ? (
            // || el?.mapTo === 'user'
            <Box className="game-cell" display="flex" gap={1}>
              <Box className="img-box">
                {el?.mapTo === 'user' && !player?.profile_image ? (
                  player?.vip_image_url ? (
                    <img
                      className="vip-svg-img"
                      src={el?.mapTo === 'user' && player?.vip_image_url}
                      alt={el?.mapTo === 'user' ? 'Tier Image' : 'Game Thumbnail'}
                    />
                  ) : (
                    <UserIcon />
                  )
                ) : (
                  <img
                    src={
                      el?.mapTo === 'user'
                        ? player?.vip_image_url
                        : '/assets/images/svg-images/table-game-thumbanil.svg'
                    }
                    alt={el?.mapTo === 'user' ? 'Tier Image' : 'Game Thumbnail'}
                    // style={{ width: '85%', height: '85%' }} // to be edited
                  />
                )}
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

export default useLeaderboard;
