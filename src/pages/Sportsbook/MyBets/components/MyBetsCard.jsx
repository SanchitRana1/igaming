import React, { useMemo } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import Decimal from 'decimal.js-light';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import CurrencyName from '../../../../components/UI-kit/CurrencyIcon';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import MenuDotIcon from '../../../../assets/icons/Menu-Dot';
import DotCircleIcon from '../../../../assets/icons/DotCircleIcon';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import { MyBetsCardWrapper } from './style';
import i18n from '../../../../translation';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import { BET_STATUS } from '../../../../utils/constants';

dayjs.extend(localizedFormat);
const calculateCashoutAmount = (bet, stake) => {
  const currentOdds = bet?.outcome?.newOdd;
  const initialOdds = bet?.price;
  const decimalPercentage = 10 / 100;

  if (!currentOdds || !initialOdds || !stake) return 0;

  const baseValue = (currentOdds * stake) / initialOdds;
  const fee = decimalPercentage * baseValue;
  const formattedPayoutValue = baseValue - fee;

  return Number(formattedPayoutValue.toFixed(9));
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
  const totalOdd = useMemo(() => {
    let totalOdds = 0;
    transaction?.Bets?.forEach((bet) => {
      const odd = new Decimal(bet?.outcome?.odd || 0);
      totalOdds = new Decimal(totalOdds).add(odd);
    });
    return totalOdds.toFixed(3);
  }, [transaction]);

  return (
    <MyBetsCardWrapper className="my-bets-card">
      <Box className="card-header">
        <Typography
          component="span"
          className={`header-label ${transaction?.settlementStatus === 'lost' ? 'lost-status' : ''}`}
        >
          {BET_STATUS?.[transaction?.settlementStatus] || ''}
        </Typography>
        <Typography variant="h5" className="heading-text">
          {`${dayjs(transaction?.createdAt).format('MMM D, YYYY')} ${dayjs(transaction?.createdAt).format('h:mm A')}`}
        </Typography>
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
          {transaction?.Bets?.map((bet, index) => (
            <Box className="card-body-content-wrap" key={index}>
              <Box className="card-body-content-box">
                <Box className="team-name-box">
                  <Box className="icon-box">
                    <DotCircleIcon />
                  </Box>
                  <Typography variant="h5" className="team-name">
                    {bet?.homeTeam?.teamName?.[i18n?.language] || ''}- {bet?.awayTeam?.teamName?.[i18n?.language] || ''}
                  </Typography>
                </Box>

                <Typography variant="h6" className="date-time-text">
                  {`${dayjs(bet?.Match?.matchDate).format('MMM D, YYYY')} ${dayjs(bet?.Match?.matchDate).format('h:mm A')}`}
                </Typography>

                <Typography variant="h6" className="winner-text">
                  {bet?.Market?.marketName?.[i18n.language]}
                </Typography>

                <Box className="winner-team-box">
                  <Box className="icon-box">
                    <CircleCheckIcon />
                  </Box>
                  <Typography variant="h5" className="winner-team-name">
                    {bet?.homeTeam?.teamName?.[i18n?.language] || ''}, {bet?.awayTeam?.teamName?.[i18n?.language] || ''}
                  </Typography>

                  <Typography variant="h5" className="winner-odds-text">
                    {bet?.outcome?.odd}
                  </Typography>
                </Box>

                {/* <Typography commponent="span" className="score-text">
                  {bet?.Match?.score ? bet?.Match?.score : '0 - 0'}
                </Typography> */}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box className="card-footer">
        <Box className="cashout-list-text-wrap">
          <Box className="text-box">
            <Typography component="span" className="text-left">
              Odds
            </Typography>
            <Typography component="span" className="text-right odds-text">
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
              Payout
            </Typography>
            <Typography component="span" className="text-right text-highlight">
              {/* {transaction.possibleWinAmount} */}
              {transaction?.settlementStatus !== 'in_game'
                ? Number(transaction?.creditAmount).toFixed(5) || 0
                : Number(totalOdd * transaction.stake).toFixed(5) || 0}
              <Box className="currency-name-box">
                <CurrencyName sx={{ height: 'unset', padding: '0' }} currencyCode={transaction?.currency} />
                {/* <img src="https://nowpayments.io/images/coins/btc.svg" alt="Currency" /> */}
              </Box>
            </Typography>
          </Box>
        </Box>
      </Box>
      {showCashoutBtn && transaction?.settlementStatus === 'in_game' && (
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
                  ).toFixed(9)
                );
              }}
            >
              {/* Cashout{' '}
              {Number(
                transaction?.cashoutAmount ?? calculateCashoutAmount(transaction?.Bets?.[0], transaction?.stake)
              ).toFixed(9)}{' '}
              {transaction.currency} */}
              {transaction?.betslipId === confirmCashoutSlipId ? (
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
    </MyBetsCardWrapper>
  );
};

export default MyBetsCard;
