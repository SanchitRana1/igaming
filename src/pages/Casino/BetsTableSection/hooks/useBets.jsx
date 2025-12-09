/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import Decimal from 'decimal.js-light';
import i18next from 'i18next';
import { startCase } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { formatCurrency } from '../../../../helpers/helper';
// import TimeDisplay from '../components/TimeDisplay';
import UserIcon from '../../../../assets/icons/User';
import UpIcon from '../../../../../public/assets/images/stock-images/Up.webp';
import DownIcon from '../../../../../public/assets/images/stock-images/Down.webp';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
import i18n from '../../../../translation';

const useBets = ({ betData, myBetTab }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // or your preferred breakpoint
  const anonymous = '/assets/images/svg-images/anonymous.svg';
  // cloumns and their mappings (common for all)
  const col = useMemo(
    () =>
      isMobile
        ? [
            { col: t('game'), alignment: 'left', mapTo: 'gameName' },
            // { col: 'Time', alignment: 'left', mapTo: 'createdAt' },
            { col: t('payout'), alignment: 'left', mapTo: 'winAmount' },
          ]
        : [
            { col: t('game'), alignment: 'left', mapTo: 'gameName' },
            ...(!myBetTab ? [{ col: t('player'), alignment: 'left', mapTo: 'user' }] : []),
            // { col: 'Time', alignment: 'left', mapTo: 'createdAt' },
            { col: t('wager'), alignment: 'left', mapTo: 'amount' },
            { col: t('multiplier'), alignment: 'left', mapTo: 'multiplier' },
            { col: t('payout'), alignment: 'left', mapTo: 'winAmount' },
          ],
    [isMobile, i18n?.language]
  );

  const columns = useMemo(
    () =>
      col.map((el) => ({
        id: el?.col?.toLowerCase(),
        label: <Typography textAlign={el?.alignment}>{t(el?.col)}</Typography>,
        mapTo: el?.mapTo,
      })),
    [col, t]
  );
  const data =
    betData.length &&
    betData
      // ?.filter((bet) => {
      //   const betIndex = bet?.betInfo?.findIndex((obj) =>
      //     obj.actionType?.toLowerCase().includes('bet')
      //   );
      //   return betIndex !== -1; // only keep if betObj exists
      // })
      ?.slice(0, 10) // getting latest 10 bets
      ?.map((bet) => {
        // win amount find from the array bet?.betInfo
        const betIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('bet'));
        const betObj = betIndex !== -1 ? bet?.betInfo?.[betIndex] || null : null;
        // bet data find from the array bet?.betInfo
        const winIndex = bet?.betInfo?.findIndex((obj) => obj.actionType?.toLowerCase().includes('win'));
        const winObj = winIndex !== -1 ? bet?.betInfo?.[winIndex] || null : null;
        const multiplierVal =
          winObj && Number(betObj?.amount) && Number(winObj?.amount)
            ? new Decimal(Number(winObj?.amount || 0))?.dividedBy(Number(betObj?.amount || 1))
            : 0;
        // const createdAt = betObj ? betObj?.createdAt : winObj?.createdAt;

        const obj = {};
        col.forEach((el) => {
          let val = '';
          let textColor = '';
          switch (el?.mapTo) {
            case 'gameName': {
              let gameName = '';
              if (bet?.gameName) {
                if (typeof bet.gameName === 'string') {
                  gameName = startCase(bet.gameName.toLowerCase());
                } else if (typeof bet.gameName === 'object' && bet.gameName[i18next?.language]) {
                  gameName = startCase(bet.gameName[i18next?.language].toLowerCase());
                } else if (typeof bet.gameName === 'object') {
                  const fallbackLang = bet.gameName.en || bet.gameName[Object.keys(bet.gameName)[0]];
                  if (fallbackLang) {
                    gameName = startCase(fallbackLang.toLowerCase());
                  }
                }
              }
              val = gameName;
              break;
            }
            case 'user':
              if (bet?.isPrivate) {
                val = (
                  <CustomTooltip title="Hidden" placement="top">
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
                  </CustomTooltip>
                );
              } else {
                val = bet?.username || '';
              }
              break;
            case 'amount': {
              const formatedAmount = betObj?.[el.mapTo] ?? 0;
              // val = betObj?.[el?.mapTo] ? (
              //   <Box display="flex" alignItems="center" gap={0.5}>
              //     <img src={betObj?.currencySymbol} alt="currency" />
              //     <Typography component="span">{formatCurrency(betObj?.[el?.mapTo], 5)}</Typography>
              //   </Box>
              // ) : (
              //   <Box display="flex" alignItems="center" gap={0.5}>
              //     <img src={betObj?.currencySymbol} alt="currency" />
              //     <Typography component="span">{formatCurrency(0, 2)}</Typography>
              //   </Box>
              // );
              val = (
                <Box display="flex" alignItems="center" gap={0.5}>
                  <img
                    src={bet?.currencySymbol || winObj?.currencySymbol}
                    alt="currebetObj?.[el?.mapTo], betObj?.[el?.mapTo]ncy"
                  />
                  <CustomTooltip title={`$ ${Number(betObj?.usdAmount || 0).toFixed(2)}`} placement="top" bold>
                    <Typography component="span">{formatCurrency(formatedAmount, formatedAmount ? 5 : 2)}</Typography>
                  </CustomTooltip>
                </Box>
              );
              break;
            }
            case 'multiplier': {
              const multiplierValue = multiplierVal > 0 ? `${Number(multiplierVal).toFixed(2)}x` : '0.00x';
              val = (
                <Box display="flex" alignItems="center" gap={0.5}>
                  <img src={multiplierVal >= 1 ? UpIcon : DownIcon} alt="currency" />
                  <Typography component="span" style={{ color: multiplierVal >= 1 ? '#72F238' : 'inherit' }}>
                    {multiplierValue}
                  </Typography>
                </Box>
              );
              textColor = multiplierVal && Number(multiplierVal) >= 1 ? '#72F238' : '';
              break;
            }
            // case 'winAmount': {
            //   val = winObj?.amount ? (
            //     <Box display="flex" alignItems="center" gap={0.5}>
            //       <img src={betObj?.currencySymbol} alt="currency" />
            //       <Typography component="span">{formatCurrency(winObj?.amount, 5)}</Typography>
            //     </Box>
            //   ) : (
            //     <Box display="flex" alignItems="center" gap={0.5}>
            //       <img src={betObj?.currencySymbol} alt="currency" />
            //       <Typography component="span">{formatCurrency(0, 2)}</Typography>
            //     </Box>
            //   );
            //   textColor = winObj?.amount && winObj?.amount > 0 ? '#72F238' : '';
            //   break;
            // }
            case 'winAmount': {
              const amount = winObj?.amount ?? 0;
              const wager = betObj?.amount ?? 0;
              // const newAmount = multiplierVal === 0 ? wager : (multiplierVal > 0 && multiplierVal < 1) ? (wager - amount ): amount
              const newAmount = amount === 0 ? 0 - wager : amount < wager ? amount - wager : amount;
              const formattedAmount = formatCurrency(newAmount, newAmount > 0 ? 5 : 2);
              val = (
                <Box display="flex" alignItems="center" gap={0.5}>
                  <img src={bet?.currencySymbol || winObj?.currencySymbol} alt="currency" />
                  <CustomTooltip title={Number(winObj?.usdAmount || 0).toFixed(2)} placement="top" bold>
                    <Typography component="span" style={{ color: multiplierVal >= 1 ? '#72F238' : 'inherit' }}>
                      {formattedAmount}
                    </Typography>
                  </CustomTooltip>
                </Box>
              );
              textColor = multiplierVal >= 1 ? '#72F238' : '';
              break;
            }
            // case 'createdAt': {
            //   val = <TimeDisplay utcTime={createdAt} />;
            //   break;
            // }

            default:
              val = bet[el?.mapTo];
          }
          obj[el?.col?.toLowerCase()] =
            el?.mapTo === 'gameName' || el?.mapTo === 'user' ? (
              // || el?.mapTo === 'user'
              <Box
                className="game-cell"
                display="flex"
                gap={1}
                onClick={el?.mapTo === 'user' && bet?.isPrivate ? (e) => e.stopPropagation() : undefined}
              >
                <Box className="img-box">
                  {el?.mapTo === 'user' && !bet?.profileImage ? (
                    bet?.vipImageUrl && !bet?.isPrivate ? (
                      <img
                        src={el?.mapTo === 'user' && bet?.vipImageUrl}
                        alt={el?.mapTo === 'user' ? 'Tier Image' : 'Game Thumbnail'}
                      />
                    ) : bet?.isPrivate ? (
                      <img src={anonymous} alt="anonymous" />
                    ) : (
                      <UserIcon />
                    )
                  ) : (
                    <img
                      src={
                        el?.mapTo === 'user'
                          ? bet?.profileImage
                          : bet?.uptProviderImage
                            ? bet?.uptProviderImage
                            : bet?.subCategoryImageUrl ||
                              bet?.thumbnailUrl?.s2 ||
                              bet?.thumbnailUrl?.s4 ||
                              bet?.thumbnailUrl?.s3 ||
                              bet?.thumbnailUrl?.s2 ||
                              bet?.thumbnailUrl?.s1 ||
                              bet?.thumbnailUrl ||
                              '/assets/images/svg-images/table-game-thumbanil.svg'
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

  return {
    columns,
    data,
  };
};

export default useBets;
