import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box, Typography, Card, Avatar, CircularProgress, useMediaQuery, useTheme } from '@mui/material';
import dayjs from 'dayjs';
import UserIcon from '@mui/icons-material/Person';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import DotIcon from '../../../../assets/icons/Dot';
import { formatMarketName, getOddName, getTypeEn, isOddActive } from '../../../../helpers/sportsBookHelper';
import { addOrRemoveToBetslip } from '../../../../helpers/store-operations';
import {
  openErrorToaster,
  openInfoToaster,
  openSuccessToaster,
} from '../../../../network/interceptors/handlers/toaster.helpers';
import BetIcon from '../../../../assets/icons/Bet';
import { getBetInfoStart } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { formattedDate } from '../../../../helpers/helper';
import DividerLogo from '../../../../components/Common_UI/DividerLogo';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
import CustomCopyButton from '../../../../components/UI-kit/CustomCopyButton';
import BetDetailModalWrapper from './style';

const BetDetailModal = ({ bet, onClose, betSlipId }) => {
  const { username, stake, price, createdAt, profileImage, fullData, Currency } = bet || {};
  const dollarIcon = '/assets/images/stock-images/dollar-yellow.svg';
  const { i18n } = useTranslation();
  const bets = useSelector(
    (state) => state.sportsbook.betslip.bets,
    (oldValue, newValue) =>
      isOddActive(oldValue, bet?.[0]?.outcome, bet?.[0]?.outcome?.isLive) ===
      isOddActive(newValue, bet?.[0]?.outcome, bet?.[0]?.outcome?.isLive)
  );
  const theme = useTheme();
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('md'));

  const { currentBetInfoLoading, currentBetInfo } = useSelector((state) => state.sportsbook.betslip);
  const dispatch = useDispatch();
  // const transformedBets = fullData.Bets.map((betInfo) => ({
  const transformedBets = currentBetInfo?.Bets?.map((betInfo) => ({
    outcome: betInfo.outcome,
    market: {
      matchMarket: {
        marketId: Number(betInfo.Market?.marketId),
        providerMarketId: betInfo.Market?.providerMarketId,
      },
      matchMarketId: betInfo?.matchMarketId,
      status: betInfo?.matchMarket?.status,
    },
    oddName: getOddName(
      [
        { type: 'home', team: { ...betInfo?.homeTeam, teamId: Number(betInfo?.homeTeamId) } },
        { type: 'away', team: { ...betInfo?.awayTeam, teamId: Number(betInfo?.awayTeamId) } },
      ],
      getTypeEn(betInfo.outcome?.type || ''),
      betInfo.outcome?.specialBetValue,
      true
    ),
    match: {
      teams: [
        { type: 'home', team: { ...betInfo?.homeTeam, teamId: Number(betInfo?.homeTeamId) } },
        { type: 'away', team: { ...betInfo?.awayTeam, teamId: Number(betInfo?.awayTeamId) } },
      ],
      countryId: betInfo?.Match?.countryId,
      sportId: betInfo?.Match?.sportId,
      tournamentId: betInfo?.Match?.tournamentId,
      matchId: betInfo?.Match?.matchId,
      matchDate: betInfo?.Match?.matchDate,
      betStatus: betInfo?.Match?.betStatus,
      status: betInfo?.Match?.status,
      isLive: betInfo?.Match?.isLive,
    },
    formatMarketName: formatMarketName(
      betInfo?.Market?.marketName?.[i18n?.language],
      betInfo?.Market?.specifier || '',
      null,
      [
        { type: 'home', team: { ...betInfo?.homeTeam, teamId: Number(betInfo?.homeTeamId) } },
        { type: 'away', team: { ...betInfo?.awayTeam, teamId: Number(betInfo?.awayTeamId) } },
      ]
    ),
    isLive: betInfo?.outcome?.isLive ?? null,
  }));

  const { Bets = [] } = fullData || {};
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(fullData?.Bets?.[0]?.betId);
      openSuccessToaster({ message: 'Bet Id copied' });
    } catch (err) {
      console.error('Failed to copy text:', err);
      openErrorToaster({ message: 'Copy Failed' });
    }
  };

  useEffect(() => {
    if (betSlipId) {
      dispatch(getBetInfoStart({ betSlipId }));
    }
  }, [betSlipId]);

  return (
    <CustomModalDialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent={
        <Typography variant="h1" className="dialog-title-text">
          <BetIcon />
          Bet Details
        </Typography>
      }
      customModalDialog="bet-detail-modal-dialog"
      betsModal
    >
      <BetDetailModalWrapper className="bet-detail-modal-wrapper">
        {currentBetInfoLoading ? (
          <Box className="loading-spinner" display="flex" justifyContent="center" alignItems="center" height="100%">
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box className="bet-detail-wrap">
              <Box className="bet-detail-box">
                <Avatar src={profileImage || ''}>{!profileImage && <UserIcon fontSize="inherit" />}</Avatar>

                <Box className="text-box">
                  <Typography variant="h6" className="username-text">
                    {username}
                    <CustomCopyButton onClick={handleClick} />
                  </Typography>
                  <Typography component="span" className="date-time-text">
                    {/* {dayjs(createdAt).format('YYYY-MM-DD HH:mm')} */}
                    {formattedDate(createdAt)}
                  </Typography>
                </Box>
              </Box>

              <Box className="bet-statistics-box">
                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    Stake
                  </Typography>
                  <Typography variant="h6" className="text">
                    {stake?.toFixed(2)}
                    <img src={Currency?.symbol ? Currency.symbol : dollarIcon} alt="Currency" />
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    Total Odds
                  </Typography>
                  <Typography variant="h6" className="text">
                    {price?.toFixed(2)}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    Payout
                  </Typography>
                  <Typography variant="h6" className="text">
                    {(stake * price).toFixed(2)}
                    <img src={Currency?.symbol ? Currency.symbol : dollarIcon} alt="Currency" />
                  </Typography>
                </Box>
              </Box>
            </Box>

            <DividerLogo />

            <Card className="bet-slip-card">
              <Box className="card-header">
                <Typography variant="h5" className="heading-text">
                  {dayjs(createdAt).format('YYYY-MM-DD HH:mm')}
                </Typography>
              </Box>
              <Box className="card-body">
                {Bets.length > 0 && (
                  <>
                    {Bets.map((subBet) => (
                      <Box className="card-body-inner">
                        <Box className="teams-text-box">
                          <Typography component="h6" className="teams-name-text">
                            <DotIcon />
                            <Typography component="span">
                              {subBet?.homeTeam?.teamName?.en} & <br />
                              {subBet?.awayTeam?.teamName?.en}
                            </Typography>
                          </Typography>

                          <Typography component="span" className="label-text">
                            {formatMarketName(
                              subBet?.Market?.marketName?.[i18n?.language],
                              subBet?.Market?.specifier || '',
                              null,
                              [
                                { type: 'home', team: { ...subBet?.homeTeam, teamId: Number(subBet?.homeTeamId) } },
                                { type: 'away', team: { ...subBet?.awayTeam, teamId: Number(subBet?.awayTeamId) } },
                              ]
                            )}
                          </Typography>
                        </Box>

                        <Typography component="span" className="date-time-text">
                          {/* {dayjs(subBet?.matchDetails?.matchTime).format('YYYY-MM-DD HH:mm')} */}
                          {formattedDate(subBet?.Match?.matchDate)}
                        </Typography>

                        <Box className="winner-team-box">
                          <Typography variant="h6" className="winner-team-name">
                            {getTypeEn(subBet?.outcome?.type) === '{$competitor1}'
                              ? subBet?.homeTeam?.teamName?.en
                              : getTypeEn(subBet?.outcome?.type) === '{$competitor2}'
                                ? subBet?.awayTeam?.teamName?.en
                                : getTypeEn(subBet?.outcome?.type)}
                          </Typography>
                          <Typography component="span" className="winner-team-odd-text">
                            {subBet?.price?.toFixed(2)}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </>
                )}
              </Box>

              <Box className="cashout-list-text-wrap">
                <Box className="text-box">
                  <Typography component="span" className="text-left">
                    Odds
                  </Typography>
                  <Typography component="span" className="text-right text-highlight">
                    {price?.toFixed(2)}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="text-left">
                    Stake
                  </Typography>
                  <CustomTooltip title={Number(currentBetInfo?.stakeUSD || 0)?.toFixed(2)} placement="top" bold>
                    <Typography component="span" className="text-right">
                      {stake?.toFixed(2)}
                      <Box className="currency-name-box">
                        <img src={Currency?.symbol ? Currency.symbol : dollarIcon} alt="Currency" />
                      </Box>
                    </Typography>
                  </CustomTooltip>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="text-left">
                    Est. Payout
                  </Typography>
                  <Typography component="span" className="text-right">
                    {(stake * price).toFixed(2)}
                    <Box className="currency-name-box">
                      <img src={Currency?.symbol ? Currency.symbol : dollarIcon} alt="Currency" />
                    </Box>
                  </Typography>
                </Box>
              </Box>
            </Card>

            <Box className="bottom-btn-box">
              <CustomButton
                buttonType="tertiary"
                onClick={(e) => {
                  e.stopPropagation();

                  transformedBets?.forEach((betInfo) => {
                    const { outcome, match, market, oddName, formatMarketName: name } = betInfo;
                    const isLive = `${betInfo?.match?.status}` === '1' && betInfo?.match?.isLive;
                    const isActive = isOddActive(bets, outcome, isLive);

                    if (isActive) {
                      openInfoToaster({ message: 'This bet is already in your bet slip' });
                      return;
                    }
                    addOrRemoveToBetslip(outcome, match, market, oddName, name, isMobileScreen, isActive, isLive);
                  });
                  onClose();
                }}
              >
                Add 1 bet to my Bet Slip
              </CustomButton>
            </Box>
          </>
        )}
      </BetDetailModalWrapper>
    </CustomModalDialog>
  );
};

export default BetDetailModal;
