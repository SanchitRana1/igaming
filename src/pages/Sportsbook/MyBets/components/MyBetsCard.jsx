import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CurrencyName from '../../../../components/UI-kit/CurrencyIcon';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import MenuDotIcon from '../../../../assets/icons/Menu-Dot';
import DotCircleIcon from '../../../../assets/icons/DotCircleIcon';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import CircleCrossIcon from '../../../../assets/icons/CircleCrossIcon';
import { MyBetsCardWrapper } from './style';
import i18n from '../../../../translation';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { BET_STATUS } from '../../../../utils/constants';
import { oddsConverter } from '../../../../helpers/helper';
import { formatMarketName, getTypeEn } from '../../../../helpers/sportsBookHelper';
import DividerLogo from '../../../../components/Common_UI/DividerLogo';

dayjs.extend(localizedFormat);
const calculateCashoutAmount = (bet, stake) => {
  const currentOdds = bet?.outcome?.odd;
  const initialOdds = bet?.price;
  const decimalPercentage = 0.1;
  if (!currentOdds || !initialOdds || !stake) return 0;

  const baseValue = (currentOdds * stake) / initialOdds;
  const fee = decimalPercentage * baseValue;
  return Number((baseValue - fee).toFixed(9));
};

// const copyBetslipId = async (id, isBet) => {
//   if (window.isSecureContext && navigator?.clipboard) {
//     await navigator.clipboard
//       .writeText(id)
//       .then(() => {
//         openSuccessToaster({ message: isBet ? 'Bet Id copied' : 'Betslip Id copied' });
//       })
//       .catch(() => {
//         openErrorToaster({ message: 'Copy Failed' });
//       });
//   }
// };
const MyBetsCard = ({
  openCashoutModal,
  showViewMoreBtn = true,
  showCashoutBtn = true,
  transaction,
  handleCashout,
  // showAllBets = false,
  cashoutLoading,
  slipId,
  // confirmCashout,
  confirmCashoutSlipId,
}) => {
  const { t } = useTranslation();
  const selectedOddFormate = useSelector((state) => state.sportsbook.setting.selectedOddFormate);
  const navigate = useNavigate();
  const { getCashoutLoading, cashoutData } = useSelector((state) => state.sportsbook.myBets);
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const isSgm = transaction?.betType === 3;
  const currencyLabel = transaction?.currency?.replace(/_/g, ' ') || '';
  const handleMatchRedirect = (bet) => {
    const matchId = bet?.Match?.matchId;
    const providerMatchId = bet?.Match?.providerMatchId;
    const isLive = bet?.Match?.isLive || false;
    if (matchId && providerMatchId) {
      navigate(`/sportsbook/event?matchId=${matchId}&isLive=${isLive}&providerMatchId=${providerMatchId}`);
    }
  };
  return (
    <MyBetsCardWrapper className="my-bets-card">
      <Box className="card-header">
        {transaction?.settlementStatus !== 'in_game' && (
          <Typography
            component="span"
            className={`header-label ${transaction?.settlementStatus === 'lost' ? 'lost-status' : ''}`}
          >
            {BET_STATUS?.[transaction?.settlementStatus] || ''}
          </Typography>
        )}
        {transaction?.Bets?.some((bet) => bet?.outcome?.isLive) && (
          <Typography component="span" className="live-label">
            {t('live')}
          </Typography>
        )}
        <Typography variant="h5" className="heading-text">
          {`${dayjs(transaction?.createdAt).format('MMM D, YYYY')} ${dayjs(transaction?.createdAt).format('h:mm A')}`}
        </Typography>
        {transaction?.currency && (
          <Box className="currency-name-box">
            <Typography component="span" className="header-label">
              {currencyLabel}
            </Typography>
          </Box>
        )}
        {showViewMoreBtn && (
          <CustomButtonIcon
            className="view-more-btn"
            onClick={() => {
              openCashoutModal(transaction);
            }}
          >
            <MenuDotIcon />
          </CustomButtonIcon>
        )}
      </Box>

      <Box className="card-body">
        <Box className="card-body-inner">
          {isSgm
            ? (() => {
                const primaryBet = transaction?.Bets?.[0];
                const homeTeamName =
                  primaryBet?.homeTeam?.teamName?.[i18n?.language] || primaryBet?.homeTeam?.teamName?.en || '';
                const awayTeamName =
                  primaryBet?.awayTeam?.teamName?.[i18n?.language] || primaryBet?.awayTeam?.teamName?.en || '';
                const hasTeamNames = Boolean(homeTeamName || awayTeamName);
                const marketFallback =
                  primaryBet?.matchMarket?.marketName?.[i18n?.language] ||
                  primaryBet?.matchMarket?.marketName?.en ||
                  '';
                return (
                  <Box className="card-body-content-wrap" key="sgm">
                    <Box
                      className="card-body-content-box"
                      onClick={() => handleMatchRedirect(primaryBet)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <Box className="team-name-box">
                        <Box className="icon-box">
                          {primaryBet?.Sport?.iconUrl ? (
                            <img src={primaryBet?.Sport?.iconUrl} alt="Sport Icon" />
                          ) : (
                            <DotCircleIcon />
                          )}
                        </Box>
                        <Typography variant="h5" className="team-name" sx={{ textTransform: 'capitalize' }}>
                          {hasTeamNames
                            ? `${homeTeamName}${homeTeamName && awayTeamName ? ' - ' : ''}${awayTeamName}`.trim()
                            : marketFallback}
                          {/* <br />
                          {t('sportsbook.sameGameMulti') ?? 'SGM'} */}
                        </Typography>
                      </Box>

                      <Typography variant="h6" className="date-time-text">
                        {`${dayjs(primaryBet?.Match?.matchDate).format('MMM D, YYYY')} ${dayjs(primaryBet?.Match?.matchDate).format('h:mm A')}`}
                      </Typography>

                      <Box
                        className="winner-team-box"
                        sx={{ flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}
                      >
                        {transaction?.Bets?.map((bet, betIndex) => (
                          <Box key={betIndex} className="sgm-selection" sx={{ width: '100%' }}>
                            <Typography variant="h6" className="winner-text" textTransform="capitalize">
                              {formatMarketName(
                                bet?.Market?.marketName?.en,
                                bet?.Market?.specifier?.[0],
                                bet?.specialBetValue,
                                [
                                  { type: 'home', team: { ...bet?.homeTeam, teamId: Number(bet?.homeTeamId) } },
                                  { type: 'away', team: { ...bet?.awayTeam, teamId: Number(bet?.awayTeamId) } },
                                ]
                              )}
                            </Typography>
                            <Box className="winner-team-box" sx={{ gap: 1 }}>
                              {!(transaction?.settlementStatus === 'in_game' || bet?.outcome?.isLive) && (
                                <Box className="icon-box">
                                  {bet?.settlementStatus === 0 ? <CircleCrossIcon /> : <CircleCheckIcon />}
                                </Box>
                              )}
                              <Typography variant="h5" className="winner-team-name" textTransform="capitalize">
                                {formatMarketName(
                                  bet?.outcome?.marketOutcome?.outcomeName?.[i18n?.language],
                                  bet?.Market?.specifier?.[0],
                                  bet?.outcome?.specialBetValue,
                                  [
                                    { type: 'home', team: { ...bet?.homeTeam, teamId: Number(bet?.homeTeamId) } },
                                    { type: 'away', team: { ...bet?.awayTeam, teamId: Number(bet?.awayTeamId) } },
                                  ]
                                ) || getTypeEn(bet?.outcome?.type || '')}
                              </Typography>
                              {/* <Typography variant="h5" className="winner-odds-text">
                                {oddsConverter(bet?.price, selectedOddFormate)}
                              </Typography> */}
                            </Box>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                    <DividerLogo />
                  </Box>
                );
              })()
            : transaction?.Bets?.map((bet, index) => {
                const isOutright = bet?.isOutrightBet ?? transaction?.isOutrightBet ?? bet?.Match?.isMatch === false;
                const tournamentName =
                  bet?.Tournament?.tournamentName?.[i18n?.language] || bet?.Tournament?.tournamentName?.en || '';
                const marketNameLabel = isOutright
                  ? bet?.matchMarket?.marketName?.[i18n?.language] || bet?.matchMarket?.marketName?.en || ''
                  : bet?.Market?.marketName?.[i18n?.language] || bet?.Market?.marketName?.en || '';
                const homeTeamName = bet?.homeTeam?.teamName?.[i18n?.language] || bet?.homeTeam?.teamName?.en || '';
                const awayTeamName = bet?.awayTeam?.teamName?.[i18n?.language] || bet?.awayTeam?.teamName?.en || '';
                const hasTeamNames = Boolean(homeTeamName || awayTeamName);
                const matchLabel = `${homeTeamName}${homeTeamName && awayTeamName ? ' - ' : ''}${awayTeamName}`.trim();
                const marketFallback =
                  bet?.matchMarket?.marketName?.[i18n?.language] || bet?.matchMarket?.marketName?.en || '';
                const headingText = isOutright
                  ? tournamentName || marketFallback
                  : hasTeamNames
                    ? matchLabel
                    : marketFallback;
                return (
                  <Box className="card-body-content-wrap" key={index}>
                    <Box
                      className="card-body-content-box"
                      onClick={() => handleMatchRedirect(bet)}
                      sx={{ cursor: 'pointer', textTransform: 'capitalize' }}
                    >
                      <Box className="team-name-box">
                        <Box className="icon-box">
                          {bet?.Sport?.iconUrl ? <img src={bet?.Sport?.iconUrl} alt="Sport Icon" /> : <DotCircleIcon />}
                        </Box>
                        <Typography variant="h5" className="team-name">
                          {headingText}
                        </Typography>
                      </Box>

                      <Typography variant="h6" className="date-time-text">
                        {`${dayjs(bet?.Match?.matchDate).format('MMM D, YYYY')} ${dayjs(bet?.Match?.matchDate).format(
                          'h:mm A'
                        )}`}
                      </Typography>

                      <Typography variant="h6" className="winner-text">
                        {formatMarketName(marketNameLabel, bet?.Market?.specifier?.[0], bet?.specialBetValue, [
                          { type: 'home', team: { ...bet?.homeTeam, teamId: Number(bet?.homeTeamId) } },
                          { type: 'away', team: { ...bet?.awayTeam, teamId: Number(bet?.awayTeamId) } },
                        ])}
                      </Typography>

                      <Box className="winner-team-box">
                        {!(transaction?.settlementStatus === 'in_game' || bet?.outcome?.isLive) && (
                          <Box className="icon-box">
                            {bet?.settlementStatus === 0 ? <CircleCrossIcon /> : <CircleCheckIcon />}
                          </Box>
                        )}
                        <Typography variant="h5" className="winner-team-name">
                          {formatMarketName(
                            bet?.outcome?.marketOutcome?.outcomeName?.[i18n?.language],
                            bet?.Market?.specifier?.[0],
                            bet?.outcome?.specialBetValue,
                            [
                              { type: 'home', team: { ...bet?.homeTeam, teamId: Number(bet?.homeTeamId) } },
                              { type: 'away', team: { ...bet?.awayTeam, teamId: Number(bet?.awayTeamId) } },
                            ]
                          ) || getTypeEn(bet?.outcome?.type || '')}
                        </Typography>

                        <Typography variant="h5" className="winner-odds-text">
                          {oddsConverter(bet?.price, selectedOddFormate)}
                        </Typography>
                      </Box>

                      {/* <Typography commponent="span" className="score-text">
                      {bet?.Match?.score ? bet?.Match?.score : '0 - 0'}
                    </Typography> */}
                    </Box>
                    {(transaction?.Bets ?? []).length - 1 === index && <DividerLogo />}
                  </Box>
                );
              })}
        </Box>
      </Box>
      <Box className="card-footer">
        <Box className="cashout-list-text-wrap">
          <Box className="text-box">
            <Typography component="span" className="text-left">
              {t('betsDetails.odds')}
            </Typography>
            <Typography component="span" className="text-right odds-text">
              {oddsConverter(transaction?.multiPrice, selectedOddFormate)}
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="text-left">
              {t('betsDetails.stake')}
            </Typography>
            <Typography component="span" className="text-right">
              {transaction?.stake}
              <Box className="currency-name-box">
                <CurrencyName sx={{ height: 'unset', padding: '0' }} currencyCode={transaction?.currency} />
                {/* <img src="https://nowpayments.io/images/coins/btc.svg" alt="Currency" /> */}
              </Box>
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="text-left">
              {t('betsDetails.payout')}
            </Typography>
            <Typography component="span" className="text-right text-highlight">
              {/* {transaction.possibleWinAmount} */}
              {transaction?.settlementStatus !== 'in_game'
                ? transaction?.settlementStatus === 'cashout'
                  ? Number(transaction?.cashoutAmount).toFixed(5) || 0
                  : Number(transaction?.creditAmount).toFixed(5) || 0
                : Number(transaction?.possibleWinAmount).toFixed(5) || 0}
              <Box className="currency-name-box">
                <CurrencyName sx={{ height: 'unset', padding: '0' }} currencyCode={transaction?.currency} />
                {/* <img src="https://nowpayments.io/images/coins/btc.svg" alt="Currency" /> */}
              </Box>
            </Typography>
          </Box>
        </Box>
      </Box>
      {showCashoutBtn && transaction?.settlementStatus === 'in_game' && environment !== 'production' && (
        <Box className="card-footer">
          <Box className="btn-box">
            <CustomButton
              buttonType="secondary"
              fullWidth
              onClick={() => {
                handleCashout(
                  transaction?.betslipId,
                  cashoutData
                    ? Number(cashoutData?.payoutValue).toFixed(9)
                    : Number(calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)).toFixed(9)
                );
              }}
            >
              {/* Cashout{' '}
              {Number(
                transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
              ).toFixed(9)}{' '}
              {transaction.currency} */}
              {transaction?.betslipId === confirmCashoutSlipId ? (
                getCashoutLoading === confirmCashoutSlipId ? (
                  <CircularProgress size={16} />
                ) : (
                  `Confirm cashout: 
                ${
                  cashoutData
                    ? Number(cashoutData?.payoutValue).toFixed(9)
                    : Number(calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake).toFixed(9))
                }   
                 ${transaction.currency}`
                )
              ) : transaction?.betslipId === slipId && cashoutLoading ? (
                <CircularProgress size={16} />
              ) : (
                `${Number(calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)).toFixed(
                  9
                )} ${transaction.currency}`
              )}
            </CustomButton>
          </Box>
        </Box>
      )}
    </MyBetsCardWrapper>
  );
};
export default MyBetsCard;
