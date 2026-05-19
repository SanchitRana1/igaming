/* eslint-disable no-unused-vars */
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Typography, Box, useTheme, useMediaQuery } from '@mui/material';
// import { useTranslation } from "react-i18next";
import { fetchMonthlyRacesStart, fetchWeeklyRacesStart } from '../../../redux-saga/races/races.redux';
import LevelFourIcon from '../../../assets/icons/Level-Four';
import LevelFiveIcon from '../../../assets/icons/Level-Five';
import LevelSixIcon from '../../../assets/icons/Level-Six';
import LevelSevenIcon from '../../../assets/icons/Level-Seven';
import LevelEightIcon from '../../../assets/icons/Level-Eight';
import LevelNineIcon from '../../../assets/icons/Level-Nine';
import LevelTenIcon from '../../../assets/icons/Level-Ten';
import UserIcon from '../../../assets/icons/User';
import RankIcon from '../../../assets/icons/RankLevel';

const useRaces = ({ type, t }) => {
  const dispatch = useDispatch();
  const { weeklyRacesLoading, weeklyRaces, monthlyRacesLoading, monthlyRaces } = useSelector((state) => state.races);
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
          { mapTo: 'rank', col: 'rank', alignment: 'left' },
          { mapTo: 'user', col: 'user', alignment: 'left' },
          { mapTo: 'wagered', col: 'wagered', alignment: 'left' },
          { mapTo: 'reward', col: 'rewards', alignment: 'left' },
        ]
        : [
          { mapTo: 'rank', col: 'rank', alignment: 'left' },
          { mapTo: 'user', col: 'user', alignment: 'left' },
          { mapTo: 'wagered', col: 'wagered', alignment: 'left' },
          { mapTo: 'reward', col: 'rewards', alignment: 'left' },
        ],
    [isMobile]
  );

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

  const raceData = type === 'weekly' ? weeklyRaces : monthlyRaces;

  const data =
    raceData?.leaderboard?.length &&
    raceData?.leaderboard?.map((player) => {
      const obj = {};
      col.forEach((el) => {
        let val = '';
        const textColor = '';
        switch (el?.mapTo) {
          case 'rank':
            val = (
              <Box className="ranking-icon-box">
                {player.rank <= 10
                  ? rankIcons[player?.rank]
                  : <RankIcon rank={Number(player?.rank)} /> || player?.rank || ''}
              </Box>
            );
            // val = rankIcons[player?.rank] || player?.rank || '';
            break;
          case 'user':
            if (player?.isPrivate) {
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
              val = player?.userName
                ? player.userName.length > 4
                  ? `${player.userName.slice(0, 4)}...`
                  : player.userName
                : '';
            }
            break;
          case 'wagered': {
            // const formatedAmount = betObj?.[el.mapTo] ?? 0;
            const truncateTo2 = (num) => Math.floor(num * 100) / 100;
            const truncatedValue = truncateTo2(Number(player?.totalXp || 0));
            if (player?.rank > 10) {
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
              val = (
                <Box display="flex" alignItems="center" gap={0.5}>
                  {/* <img src={currencyIcon} alt="currency" /> */}
                  <Typography component="span">
                    {/* $ {formatCurrencyWithComma(Number(player?.totalXp).toFixed(2)) || '0.00'} */}${' '}
                    {formatCurrencyWithComma(truncatedValue.toFixed(2)) || '0.00'}
                  </Typography>
                </Box>
              );
            }
            // val = player?.totalXp || '';
            break;
          }
          case 'reward': {
            const truncateTo2 = (num) => Math.floor(num * 100) / 100;
            const truncatedValue = truncateTo2(Number(player?.rewardAmount || 0));
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <Typography component="span" style={{
                  color: '#72f238', filter: 'drop-shadow(0 0 1px #72f238) drop-shadow(0 0 15px #72f23888)'
                }}>
                  $ {formatCurrencyWithComma(truncatedValue.toFixed(2)) || '0.00'}
                </Typography>
              </Box>
            );
            break;
          }
          default:
            val = '123';
        }
        obj[el?.col?.toLowerCase()] =
          el?.mapTo === 'user' ? (
            // || el?.mapTo === 'user'
            <Box className="game-cell" display="flex" gap={1}>
              <Box className="img-box">
                {el?.mapTo === 'user' && !player?.profile_image ? (
                  player?.vipImageUrl ? (
                    <img
                      className="vip-svg-img"
                      src={el?.mapTo === 'user' && player?.vipImageUrl}
                      alt={el?.mapTo === 'user' ? 'Tier Image' : 'Game Thumbnail'}
                    />
                  ) : (
                    <UserIcon />
                  )
                ) : (
                  <img
                    src={
                      el?.mapTo === 'user' ? player?.vipImageUrl : '/assets/images/svg-images/table-game-thumbanil.svg'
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

  const formatCurrency = (value) => {
    if (!value) return '';
    // Remove all characters except numbers and decimal
    const cleaned = value.toString().replace(/[^\d.]/g, '');
    const [integerPart, decimalPart] = cleaned.split('.');

    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return decimalPart ? `$ ${formattedInteger}.${decimalPart}` : `$ ${formattedInteger}`;
  };
  useEffect(() => {
    if (type === 'weekly') dispatch(fetchWeeklyRacesStart());
    if (type === 'monthly') dispatch(fetchMonthlyRacesStart());
  }, [type]);

  return {
    columns,
    data,
    weeklyRacesLoading,
    monthlyRacesLoading,
    formatCurrency,
  };
};
export default useRaces;
