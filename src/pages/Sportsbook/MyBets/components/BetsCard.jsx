import React, { useMemo } from 'react';
import { Box, CircularProgress, Divider, Typography } from '@mui/material';
import dayjs from 'dayjs';
import Decimal from 'decimal.js-light';
import DiamondIcon from '@assets/icons/Diamond';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { BetsCardWrapper } from './style';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CurrencyName from '../../../../components/UI-kit/CurrencyIcon';
import i18n from '../../../../translation';

dayjs.extend(localizedFormat);
const calculateCashoutAmount = (bet, stake) => {
  const currentOdds = bet?.outcome?.odd;
  const initialOdds = bet?.price;
  const decimalPercentage = 10 / 100;

  if (!currentOdds || !initialOdds || !stake) return 0;

  const baseValue = (currentOdds * stake) / initialOdds;
  const fee = decimalPercentage * baseValue;
  const formattedPayoutValue = baseValue - fee;

  return Number(formattedPayoutValue.toFixed(9));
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
  confirmCashout,
}) => {
  const totalOdd = useMemo(() => {
    let totalOdds = 1;
    transaction?.Bets?.forEach((bet) => {
      const odd = new Decimal(bet?.outcome?.odd || 1);
      totalOdds = new Decimal(totalOdds).times(odd);
    });
    return totalOdds.toFixed(3);
  }, [transaction]);

  // const [slipId, setSlipId] = useState("")
  // const [confirmCashout, setConfirmCashout] = useState(false)

  return (
    <BetsCardWrapper className="bets-card">
      <Box className="card-header">
        <Typography variant="h5" className="heading-text">
          {`${dayjs(transaction?.createdAt).format('MMM D, YYYY')} ${dayjs(transaction.createdAt).format('h:mm A')}`}
        </Typography>
        {showViewMoreBtn && (
          <CustomButton
            buttonType="text-btn"
            className="view-more-btn"
            onClick={() => {
              openCashoutModal(transaction);
            }}
          >
            View More
          </CustomButton>
        )}
      </Box>

      <Box className="card-body">
        <Box className="cashout-match-about-box">
          <Box className="status-box">
            {transaction?.Bets[0]?.Match?.isLive && (
              <Typography component="span" className="live-label">
                Live
              </Typography>
            )}
            <Typography component="span" className="live-status">
              1st Set
            </Typography>
            <Typography component="span" className="result-text">
              {transaction?.Bets.length <= 1 ? 'Single' : 'Multi'}
            </Typography>
          </Box>
          {/* <Typography variant="h6" className="cashout-date-time-text">
            {formattedDate}
          </Typography>
          <Typography component="span" className="country-name">
            {countryName}
          </Typography> */}
        </Box>

        {showAllBets ? (
          transaction?.Bets?.map((bet) => (
            <Box className="bet-wrap">
              <Divider className="heading-text">{bet?.Market?.marketName?.[i18n.language]}</Divider>
              <Box className="icon">
                {transaction?.Bets[0]?.Sport?.iconUrl ? (
                  <img src={transaction.Bets[0].Sport.iconUrl} alt="Currency" />
                ) : (
                  <DiamondIcon />
                )}{' '}
                <Typography variant="h5" className="heading-text">
                  {bet?.Sport?.sportName[i18n.language]}
                </Typography>
              </Box>
              <Typography variant="h5" className="heading-text">
                {/* {`${dayjs(bet?.Match?.matchDate).format('MMM D, YYYY')} ${dayjs(transaction.createdAt).format('h:mm A')}`} */}
                {`${dayjs(bet?.Match?.matchDate).format('MMM D, YYYY')} ${dayjs(bet?.Match?.matchDate).format('h:mm A')}`}
              </Typography>

              <Box className="cashout-teams-name-wrap">
                <Box className="cashout-teams-name-box">
                  <Box className="text-box">
                    <Typography variant="h5" className="cashout-team-name">
                      {bet?.homeTeam?.teamName?.[i18n?.language] || ''}
                    </Typography>
                  </Box>

                  <Box className="text-box">
                    <Typography variant="h5" className="cashout-team-name">
                      {bet?.awayTeam?.teamName?.[i18n?.language] || ''}
                    </Typography>
                  </Box>
                </Box>

                <Box className="cashout-scores-wrap">
                  <Box className="cashout-score-box">
                    <Typography variant="h6" className="score-text highlighted-score">
                      {bet?.outcome?.odd}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))
        ) : (
          <Box className="cashout-teams-name-wrap">
            <Box className="cashout-teams-name-box">
              <Box className="text-box">
                <Typography variant="h5" className="cashout-team-name">
                  {transaction?.Bets[0]?.homeTeam?.teamName?.[i18n?.language] || ''}
                </Typography>
              </Box>

              <Box className="text-box">
                <Typography variant="h5" className="cashout-team-name">
                  {transaction?.Bets[0]?.awayTeam?.teamName?.[i18n?.language] || ''}
                </Typography>
              </Box>
            </Box>

            <Box className="cashout-scores-wrap">
              <Box className="cashout-score-box">
                <Typography variant="h6" className="score-text highlighted-score">
                  {transaction?.Bets[0]?.outcome?.odd}
                </Typography>
              </Box>
            </Box>
          </Box>
        )}

        <Box className="cashout-list-text-wrap">
          <Box className="text-box">
            <Typography component="span" className="text-left">
              Odds
            </Typography>
            <Typography component="span" className="text-right text-highlight">
              {/* {transaction?.Bets[0]?.outcome?.odd} */}
              {totalOdd}
            </Typography>
          </Box>

          <Box className="text-box">
            <Typography component="span" className="text-left">
              Stake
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
              Est. Payout
            </Typography>
            <Typography component="span" className="text-right">
              {transaction?.possibleWinAmount.toFixed(6)}
              <Box className="currency-name-box">
                <CurrencyName sx={{ height: 'unset', padding: '0' }} currencyCode={transaction?.currency} />
                {/* <img src="https://nowpayments.io/images/coins/btc.svg" alt="Currency" /> */}
              </Box>
            </Typography>
          </Box>
        </Box>
      </Box>

      {showCashoutBtn && transaction.settlementStatus === 'in_game' && (
        <Box className="card-footer">
          <Box className="btn-box">
            <CustomButton
              buttonType="secondary"
              fullWidth
              onClick={() => {
                handleCashout(
                  transaction?.betslipId,
                  Number(
                    transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                  ).toFixed(9),
                  slipId,
                  confirmCashout
                );
              }}
            >
              {/* Cashout{' '}
              {Number(
                transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
              ).toFixed(9)}{' '}
              {transaction.currency} */}
              {transaction?.betslipId === slipId && confirmCashout ? (
                `Confirm cashout: ${Number(
                  transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                ).toFixed(9)} ${transaction.currency}`
              ) : transaction?.betslipId === slipId && cashoutLoading ? (
                <CircularProgress size={16} />
              ) : (
                `${Number(
                  transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
                ).toFixed(9)} ${transaction.currency}`
              )}
            </CustomButton>
          </Box>
        </Box>
      )}
    </BetsCardWrapper>
  );
};

export default BetsCard;
