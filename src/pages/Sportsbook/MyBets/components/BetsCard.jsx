import React from 'react';
import { Box, CircularProgress, Divider, Typography } from '@mui/material';
import dayjs from 'dayjs';
import DiamondIcon from '@assets/icons/Diamond';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { BetsCardWrapper } from './style';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CurrencyName from '../../../../components/UI-kit/CurrencyIcon';
import { formatMarketName, getTypeEn } from '../../../../helpers/sportsBookHelper';
import { oddsConverter } from '../../../../helpers/helper';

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

const BetsCard = ({
  openCashoutModal,
  showViewMoreBtn = true,
  showCashoutBtn = true,
  transaction,
  handleCashout,
  showAllBets = false,
  cashoutLoading,
  slipId,
  confirmCashoutSlipId,
}) => {
  const { t, i18n } = useTranslation();
  const { getCashoutLoading, cashoutData } = useSelector((state) => state.sportsbook.myBets);
  const selectedOddFormate = useSelector((state) => state.sportsbook.setting.selectedOddFormate);
  const environment = import.meta.env.VITE_APP_ENVIRONMENT;
  const currencyLabel = transaction?.currency?.replace(/_/g, ' ') || '';

  const getTeamName = (team) => team?.teamName?.[i18n.language] || team?.teamName?.en || '';

  const getSportName = (sport) => sport?.sportName?.[i18n.language] || sport?.sportName?.en || '';

  const isOutrightBet = (bet) => bet?.isOutrightBet ?? transaction?.isOutrightBet ?? bet?.Match?.isMatch === false;

  const getMarketLabel = (bet) => {
    const marketName = isOutrightBet(bet)
      ? bet?.matchMarket?.marketName?.[i18n.language] || bet?.matchMarket?.marketName?.en
      : bet?.Market?.marketName?.[i18n.language] || bet?.Market?.marketName?.en;

    return formatMarketName(marketName, bet?.Market?.specifier?.[0], bet?.specialBetValue, [
      { type: 'home', team: { ...bet?.homeTeam, teamId: Number(bet?.homeTeamId) } },
      { type: 'away', team: { ...bet?.awayTeam, teamId: Number(bet?.awayTeamId) } },
    ]);
  };

  const getTournamentName = (bet) =>
    bet?.Tournament?.tournamentName?.[i18n.language] || bet?.Tournament?.tournamentName?.en || '';

  const getOutcomeName = (bet) =>
    formatMarketName(
      bet?.outcome?.marketOutcome?.outcomeName?.[i18n?.language],
      bet?.Market?.specifier?.[0],
      bet?.outcome?.specialBetValue,
      [
        { type: 'home', team: { ...bet?.homeTeam, teamId: Number(bet?.homeTeamId) } },
        { type: 'away', team: { ...bet?.awayTeam, teamId: Number(bet?.awayTeamId) } },
      ]
    ) || getTypeEn(bet?.outcome?.type || '');

  return (
    <BetsCardWrapper className="bets-card">
      <Box className="card-header">
        <Typography variant="h5" className="heading-text">
          {`${dayjs(transaction?.createdAt).format('MMM D, YYYY')} ${dayjs(transaction?.createdAt).format('h:mm A')}`}
        </Typography>
        {transaction?.currency && (
          <Box className="currency-name-box">
            <Typography component="span" className="live-label currency-label">
              {currencyLabel}
            </Typography>
          </Box>
        )}
        {showViewMoreBtn && (
          <CustomButton buttonType="text-btn" className="view-more-btn" onClick={() => openCashoutModal(transaction)}>
            {t('betDetails.viewMore')}
          </CustomButton>
        )}
      </Box>

      <Box className="card-body">
        <Box className="cashout-match-about-box">
          <Box className="status-box">
            {transaction?.Bets[0]?.Match?.isLive && (
              <Typography component="span" className="live-label">
                {t('betsDetails.live')}
              </Typography>
            )}
            <Typography component="span" className="live-status">
              {t('betsDetails.firstSet')}
            </Typography>
            <Typography component="span" className="result-text">
              {transaction?.Bets.length <= 1 ? t('betsDetails.single') : t('betsDetails.multi')}
            </Typography>
          </Box>
        </Box>

        {showAllBets ? (
          transaction?.Bets?.map((bet, index) => {
            const isOutright = isOutrightBet(bet);
            const tournamentName = getTournamentName(bet);
            const outcomeName = getOutcomeName(bet);
            return (
              <Box key={index} className="bet-wrap">
                <Divider className="heading-text">{getMarketLabel(bet)}</Divider>

                <Box className="icon">
                  {bet?.Sport?.iconUrl ? (
                    <img src={bet?.Sport?.iconUrl} alt={t('betsDetails.sportIcon')} />
                  ) : (
                    <DiamondIcon />
                  )}
                  <Typography variant="h5" className="heading-text">
                    {getSportName(bet?.Sport)}
                  </Typography>
                </Box>

                <Typography variant="h5" className="heading-text">
                  {`${dayjs(bet?.Match?.matchDate).format('MMM D, YYYY')} ${dayjs(bet?.Match?.matchDate).format('h:mm A')}`}
                </Typography>

                <Box className="cashout-teams-name-wrap">
                  <Box className="cashout-teams-name-box">
                    {isOutright ? (
                      <>
                        {tournamentName ? (
                          <Box className="text-box" marginBottom={1} paddingBottom={0}>
                            <Typography variant="h5" className="cashout-team-name">
                              {tournamentName}
                            </Typography>
                          </Box>
                        ) : null}
                        {outcomeName ? (
                          <Box className="text-box">
                            <Typography variant="h5" className="cashout-team-name" sx={{ textTransform: 'capitalize' }}>
                              {outcomeName}
                            </Typography>
                          </Box>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <Box className="text-box" marginBottom={1} paddingBottom={0}>
                          <Typography variant="h5" className="cashout-team-name">
                            {getTeamName(bet?.homeTeam)} - {getTeamName(bet?.awayTeam)}
                          </Typography>
                        </Box>{' '}
                        <Box className="text-box">
                          <Typography variant="h5" className="cashout-team-name" sx={{ textTransform: 'capitalize' }}>
                            {outcomeName}
                          </Typography>
                        </Box>
                      </>
                    )}
                    {/* <Box className="text-box">
                    <Typography variant="h5" className="cashout-team-name">
                      {getTeamName(bet?.awayTeam)}
                    </Typography>
                  </Box> */}
                  </Box>
                  {transaction?.betType !== 3 && (
                    <Box className="cashout-scores-wrap">
                      <Box className="cashout-score-box">
                        <Typography variant="h6" className="score-text highlighted-score">
                          {oddsConverter(bet?.price, selectedOddFormate)}
                        </Typography>
                      </Box>
                    </Box>
                  )}
                </Box>
              </Box>
            );
          })
        ) : (
          <Box className="cashout-teams-name-wrap">
            <Box className="cashout-teams-name-box">
              <Box className="text-box">
                <Typography variant="h5" className="cashout-team-name">
                  {getTeamName(transaction?.Bets[0]?.homeTeam)}
                </Typography>
              </Box>
              <Box className="text-box">
                <Typography variant="h5" className="cashout-team-name">
                  {getTeamName(transaction?.Bets[0]?.awayTeam)}
                </Typography>
              </Box>
            </Box>
            <Box className="cashout-scores-wrap">
              <Box className="cashout-score-box">
                <Typography variant="h6" className="score-text highlighted-score">
                  {transaction?.Bets[0]?.price}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}

        <Box className="cashout-list-text-wrap">
          <Box className="text-box">
            <Typography component="span" className="text-left">
              {t('betsDetails.odds')}
            </Typography>
            <Typography component="span" className="text-right text-highlight">
              {transaction?.multiPrice}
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
              </Box>
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="text-left">
              {t('betDetails.estPayout')}
            </Typography>
            <Typography component="span" className="text-right">
              {transaction?.possibleWinAmount.toFixed(6)}
              <Box className="currency-name-box">
                <CurrencyName sx={{ height: 'unset', padding: '0' }} currencyCode={transaction?.currency} />
              </Box>
            </Typography>
          </Box>
        </Box>
      </Box>

      {showCashoutBtn && transaction.settlementStatus === 'in_game' && environment !== 'production' && (
        <Box className="card-footer">
          <Box className="btn-box">
            <CustomButton
              buttonType="secondary"
              fullWidth
              onClick={() => {
                handleCashout(
                  transaction?.betslipId,
                  cashoutData?.payoutValue
                    ? Number(cashoutData?.payoutValue).toFixed(9)
                    : Number(calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)).toFixed(9),
                  slipId,
                  confirmCashoutSlipId
                );
              }}
            >
              {transaction?.betslipId === confirmCashoutSlipId ? (
                getCashoutLoading === confirmCashoutSlipId ? (
                  <CircularProgress size={16} />
                ) : (
                  `Confirm cashout: ${
                    cashoutData
                      ? Number(cashoutData?.payoutValue).toFixed(9)
                      : Number(calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake).toFixed(9))
                  } 
                    ${transaction.currency}`
                )
              ) : transaction?.betslipId === slipId && cashoutLoading ? (
                <CircularProgress size={16} />
              ) : (
                `${Number(calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)).toFixed(9)} ${transaction.currency}`
              )}
            </CustomButton>
          </Box>
        </Box>
      )}
    </BetsCardWrapper>
  );
};

export default BetsCard;
