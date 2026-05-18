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
  // openErrorToaster,
  openInfoToaster,
  // openSuccessToaster,
} from '../../../../network/interceptors/handlers/toaster.helpers';
import BetIcon from '../../../../assets/icons/Bet';
import { addOddToBetslip, getBetInfoStart } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { formattedDate } from '../../../../helpers/helper';
import DividerLogo from '../../../../components/Common_UI/DividerLogo';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
import CustomCopyButton from '../../../../components/UI-kit/CustomCopyButton';
import BetDetailModalWrapper from './style';

const BetDetailModal = ({ bet, onClose, betSlipId, showCurrencyBadge = false }) => {
  const { t, i18n } = useTranslation();
  const { username, isPrivate, stake, price, multiPrice, createdAt, profileImage, fullData, Currency } = bet || {};
  const currencyLabel =
    Currency?.currencyCode || Currency?.code || Currency?.name || Currency?.symbol || bet?.currency || '';
  const dollarIcon = '/assets/images/stock-images/dollar-yellow.svg';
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
  const isSgm = currentBetInfo?.betType === 3;
  const getSportName = (sport) => sport?.sportName?.[i18n.language] || sport?.sportName?.en || '';
  const isOutrightBet = (betInfo) =>
    betInfo?.isOutrightBet ??
    currentBetInfo?.isOutrightBet ??
    bet?.isOutrightBet ??
    betInfo?.isOutright ??
    currentBetInfo?.isOutright ??
    bet?.isOutright ??
    betInfo?.Match?.isMatch === false;

  const buildSgmBetDetails = () => {
    const primaryBet = currentBetInfo?.Bets?.[0];
    if (!primaryBet) return null;

    const homeTeamName = primaryBet?.homeTeam?.teamName?.[i18n?.language] || primaryBet?.homeTeam?.teamName?.en || '';
    const awayTeamName = primaryBet?.awayTeam?.teamName?.[i18n?.language] || primaryBet?.awayTeam?.teamName?.en || '';
    const cbLegs = currentBetInfo?.Bets?.map((subBet) => ({
      matchMarketId: subBet?.matchMarketId,
      outcomeId: subBet?.outcomeId,
      marketName: subBet?.Market?.marketName?.[i18n?.language] || subBet?.Market?.marketName?.en || '',
      outcomeName: formatMarketName(
        subBet?.outcome?.marketOutcome?.outcomeName?.[i18n?.language] ||
          subBet?.outcome?.marketOutcome?.outcomeName?.en,
        subBet?.Market?.specifier?.[0],
        subBet?.outcome?.specialBetValue,
        [
          { type: 'home', team: { ...subBet?.homeTeam, teamId: Number(subBet?.homeTeamId) } },
          { type: 'away', team: { ...subBet?.awayTeam, teamId: Number(subBet?.awayTeamId) } },
        ]
      ),
      odd: subBet?.price,
      providerOutcomeId: subBet?.outcome?.providerOutcomeId,
      specialBetValue: subBet?.outcome?.specialBetValue,
      marketId: subBet?.marketId,
    }))?.filter((leg) => leg?.matchMarketId && leg?.outcomeId);

    return {
      countryId: primaryBet?.countryId || primaryBet?.Match?.countryId,
      sportId: primaryBet?.sportId || primaryBet?.Match?.sportId,
      feedProvider: 1,
      outcomeType: 'Same Game Multi',
      specialBetValue: primaryBet?.outcome?.specialBetValue,
      tournamentId: primaryBet?.tournamentId || primaryBet?.Match?.tournamentId,
      odds: multiPrice ?? price ?? primaryBet?.price,
      providerOutcomeId: primaryBet?.outcome?.providerOutcomeId,
      marketId: primaryBet?.Market?.marketId,
      matchId: primaryBet?.matchId,
      matchMarketId: primaryBet?.matchMarketId,
      matchMarketIds: currentBetInfo?.Bets?.map((b) => b?.matchMarketId).filter(Boolean),
      homeTeamId: Number(primaryBet?.homeTeamId),
      awayTeamId: Number(primaryBet?.awayTeamId),
      homeTeam: homeTeamName,
      awayTeam: awayTeamName,
      outcomeId: primaryBet?.outcomeId,
      marketName:
        primaryBet?.Market?.marketName?.[i18n?.language] || primaryBet?.Market?.marketName?.en || 'Same Game Multi',
      isLive: primaryBet?.outcome?.isLive ?? primaryBet?.Match?.isLive,
      providerMatchId: primaryBet?.Match?.providerMatchId,
      matchTime: primaryBet?.Match?.matchDate,
      status: true,
      betStatus: primaryBet?.betStatus ?? primaryBet?.Match?.betStatus,
      marketStatus: primaryBet?.matchMarket?.status || 'active',
      messageNumber: primaryBet?.outcome?.messageNumber,
      providerMarketId: primaryBet?.Market?.providerMarketId ?? primaryBet?.matchMarket?.providerMarketId,
      isSameGameMulti: true,
      cbLegs,
    };
  };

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
      betInfo?.Market?.marketName?.[i18n?.language] || betInfo?.Market?.marketName?.en,
      betInfo?.Market?.specifier || '',
      betInfo?.outcome?.specialBetValue,
      [
        { type: 'home', team: { ...betInfo?.homeTeam, teamId: Number(betInfo?.homeTeamId) } },
        { type: 'away', team: { ...betInfo?.awayTeam, teamId: Number(betInfo?.awayTeamId) } },
      ]
    ),
    isLive: betInfo?.outcome?.isLive ?? null,
  }));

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
          {t('betDetails.title')}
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
                <Avatar src={isPrivate ? '/assets/images/svg-images/anonymous.svg' : profileImage || ''}>
                  {!isPrivate && !profileImage && <UserIcon fontSize="inherit" />}
                </Avatar>

                <Box className="text-box">
                  <Typography variant="h6" className="username-text">
                    {isPrivate ? (
                      <Typography
                        component="span"
                        style={{
                          fontStyle: 'italic',
                          cursor: 'not-allowed',
                          userSelect: 'none',
                        }}
                      >
                        {t('hidden')}
                      </Typography>
                    ) : (
                      <>
                        {username}
                        <CustomCopyButton data={fullData?.User?.userName} message={t('betDetails.copySuccess')} />
                      </>
                    )}
                  </Typography>
                  <Typography component="span" className="date-time-text">
                    {formattedDate(createdAt)}
                  </Typography>
                </Box>
              </Box>

              <Box className="bet-statistics-box">
                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('betDetails.stake')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {stake?.toFixed(2)}
                    <img src={Currency?.symbol ? Currency.symbol : dollarIcon} alt="Currency" />
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('betDetails.totalOdds')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {(multiPrice || price)?.toFixed(2)}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    {t('betDetails.payout')}
                  </Typography>
                  <Typography variant="h6" className="text">
                    {(stake * (multiPrice || price)).toFixed(2)}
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
                {showCurrencyBadge && currencyLabel && (
                  <Box className="currency-name-box">
                    <Typography component="span" className="currency-label">
                      {String(currencyLabel).replace(/_/g, ' ')}
                    </Typography>
                  </Box>
                )}
              </Box>
              <Box className="card-body">
                {currentBetInfo?.Bets?.length > 0 &&
                  (isSgm
                    ? (() => {
                        const primaryBet = currentBetInfo.Bets[0];
                        const homeTeamName =
                          primaryBet?.homeTeam?.teamName?.[i18n?.language] || primaryBet?.homeTeam?.teamName?.en || '';
                        const awayTeamName =
                          primaryBet?.awayTeam?.teamName?.[i18n?.language] || primaryBet?.awayTeam?.teamName?.en || '';
                        const hasTeamNames = Boolean(homeTeamName || awayTeamName);
                        return (
                          <Box key="sgm" className="card-body-inner sgm-wrap">
                            <Box className="teams-text-box">
                              <Typography component="h6" className="teams-name-text">
                                {primaryBet?.Sport?.iconUrl ? (
                                  <img src={primaryBet?.Sport?.iconUrl} alt="sport-icon" className="sport-icon" />
                                ) : (
                                  <DotIcon />
                                )}
                                <Typography component="span">
                                  {hasTeamNames
                                    ? `${homeTeamName} & ${awayTeamName}`
                                    : primaryBet?.matchMarket?.marketName?.[i18n?.language] ||
                                      primaryBet?.matchMarket?.marketName?.en ||
                                      ''}
                                  {/* <br />
                                  {t('sportsbook.sameGameMulti') ?? 'SGM'} */}
                                </Typography>
                              </Typography>
                            </Box>

                            <Typography component="span" className="date-time-text">
                              {formattedDate(primaryBet?.Match?.matchDate)}
                            </Typography>

                            <Box
                              className="winner-team-box"
                              sx={{ flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}
                            >
                              {currentBetInfo.Bets.map((subBet) => (
                                <Box key={subBet.betId} className="sgm-selection" sx={{ width: '100%' }}>
                                  <Typography component="span" className="label-text" textTransform="capitalize">
                                    {formatMarketName(
                                      subBet?.Market?.marketName?.[i18n?.language] || subBet?.Market?.marketName?.en,
                                      subBet?.Market?.specifier,
                                      subBet?.outcome?.specialBetValue,
                                      [
                                        {
                                          type: 'home',
                                          team: { ...subBet?.homeTeam, teamId: Number(subBet?.homeTeamId) },
                                        },
                                        {
                                          type: 'away',
                                          team: { ...subBet?.awayTeam, teamId: Number(subBet?.awayTeamId) },
                                        },
                                      ]
                                    )}
                                  </Typography>
                                  <Box className="winner-team-box" sx={{ gap: 1 }}>
                                    <Typography variant="h6" className="winner-team-name" textTransform="capitalize">
                                      {formatMarketName(
                                        subBet?.outcome?.marketOutcome?.outcomeName?.[i18n?.language],
                                        subBet?.Market?.specifier?.[0],
                                        subBet?.outcome?.specialBetValue,
                                        [
                                          {
                                            type: 'home',
                                            team: { ...subBet?.homeTeam, teamId: Number(subBet?.homeTeamId) },
                                          },
                                          {
                                            type: 'away',
                                            team: { ...subBet?.awayTeam, teamId: Number(subBet?.awayTeamId) },
                                          },
                                        ]
                                      ) || getTypeEn(subBet?.outcome?.type || '')}
                                    </Typography>
                                    {/* <Typography component="span" className="winner-team-odd-text">
                                      {subBet?.price?.toFixed(2)}
                                    </Typography> */}
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          </Box>
                        );
                      })()
                    : currentBetInfo.Bets.map((subBet) => {
                        const isOutright = isOutrightBet(subBet);
                        const marketName = isOutright
                          ? subBet?.matchMarket?.marketName?.[i18n?.language] || subBet?.matchMarket?.marketName?.en
                          : subBet?.Market?.marketName?.[i18n?.language] || subBet?.Market?.marketName?.en;
                        const formattedMarket = formatMarketName(
                          marketName,
                          subBet?.Market?.specifier,
                          subBet?.specialBetValue,
                          [
                            { type: 'home', team: { ...subBet?.homeTeam, teamId: Number(subBet?.homeTeamId) } },
                            { type: 'away', team: { ...subBet?.awayTeam, teamId: Number(subBet?.awayTeamId) } },
                          ]
                        );
                        const tournamentName =
                          subBet?.Tournament?.tournamentName?.[i18n?.language] ||
                          subBet?.Tournament?.tournamentName?.en ||
                          subBet?.tournamentName?.[i18n?.language] ||
                          subBet?.tournamentName?.en ||
                          subBet?.tournamentName ||
                          '';
                        const outcomeName =
                          formatMarketName(
                            subBet?.outcome?.marketOutcome?.outcomeName?.[i18n?.language],
                            subBet?.Market?.specifier?.[0],
                            subBet?.outcome?.specialBetValue,
                            [
                              { type: 'home', team: { ...subBet?.homeTeam, teamId: Number(subBet?.homeTeamId) } },
                              { type: 'away', team: { ...subBet?.awayTeam, teamId: Number(subBet?.awayTeamId) } },
                            ]
                          ) || getTypeEn(subBet?.outcome?.type || '');
                        const homeTeamName =
                          subBet?.homeTeam?.teamName?.[i18n?.language] || subBet?.homeTeam?.teamName?.en || '';
                        const awayTeamName =
                          subBet?.awayTeam?.teamName?.[i18n?.language] || subBet?.awayTeam?.teamName?.en || '';
                        return (
                          <Box key={subBet.betId} className="card-body-inner">
                            <Box className="teams-text-box">
                              <Typography component="h6" className="teams-name-text">
                                {subBet?.Sport?.iconUrl ? (
                                  <img src={subBet?.Sport?.iconUrl} alt="sport-icon" className="sport-icon" />
                                ) : (
                                  <DotIcon />
                                )}

                                <Typography component="span">
                                  {isOutright ? (
                                    tournamentName || getSportName(subBet?.Sport)
                                  ) : (
                                    <>
                                      {homeTeamName} & <br />
                                      {awayTeamName}
                                    </>
                                  )}
                                </Typography>
                              </Typography>

                              {formattedMarket && (
                                <Typography component="span" className="label-text">
                                  {formattedMarket}
                                </Typography>
                              )}
                            </Box>

                            <Typography component="span" className="date-time-text">
                              {formattedDate(subBet?.Match?.matchDate)}
                            </Typography>

                            <Box className="winner-team-box">
                              <Typography variant="h6" className="winner-team-name">
                                {outcomeName}
                              </Typography>
                              <Typography component="span" className="winner-team-odd-text">
                                {subBet?.price?.toFixed(2)}
                              </Typography>
                            </Box>
                          </Box>
                        );
                      }))}
              </Box>

              <Box className="cashout-list-text-wrap">
                <Box className="text-box">
                  <Typography component="span" className="text-left">
                    {t('betDetails.odds')}
                  </Typography>
                  <Typography component="span" className="text-right text-highlight">
                    {(multiPrice || price)?.toFixed(2)}
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="text-left">
                    {t('betDetails.stake')}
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
                    {t('betDetails.estPayout')}
                  </Typography>
                  <Typography component="span" className="text-right">
                    {(stake * (multiPrice || price)).toFixed(2)}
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

                  if (isSgm) {
                    const sgmBet = buildSgmBetDetails();
                    if (sgmBet) {
                      dispatch(addOddToBetslip({ betDetails: sgmBet }));
                    }
                    onClose();
                    return;
                  }

                  transformedBets?.forEach((betInfo) => {
                    const { outcome, match, market, oddName, formatMarketName: name } = betInfo;
                    const isLive = `${betInfo?.match?.status}` === '1' && betInfo?.match?.isLive;
                    const isActive = isOddActive(bets, outcome, isLive);

                    if (isActive) {
                      openInfoToaster({ message: t('betDetails.betExists') });
                      return;
                    }
                    addOrRemoveToBetslip(outcome, match, market, oddName, name, isMobileScreen, isActive, isLive);
                  });
                  onClose();
                }}
              >
                {t('betDetails.addBetButton')}
              </CustomButton>
            </Box>
          </>
        )}
      </BetDetailModalWrapper>
    </CustomModalDialog>
  );
};

export default BetDetailModal;
