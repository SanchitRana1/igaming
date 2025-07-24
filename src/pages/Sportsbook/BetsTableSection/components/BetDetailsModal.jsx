import React from 'react';
import { Box, Typography, Card, Avatar } from '@mui/material';
import dayjs from 'dayjs';
import UserIcon from '@mui/icons-material/Person';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CopyIcon from '../../../../assets/icons/Copy';
import BetDetailModalWrapper from './style';
import DotIcon from '../../../../assets/icons/Dot';

const BetDetailModal = ({ bet, onClose }) => {
  const { username, stake, price, createdAt, profileImage, fullData, Currency } = bet || {};
  const { Bets = [] } = fullData || {};
  return (
    <CustomModalDialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent="Bet Details"
      customModalDialog="bet-detail-modal-dialog"
    >
      <BetDetailModalWrapper className="bet-detail-modal-wrapper">
        <Box className="bet-detail-wrap">
          <Box className="bet-detail-box">
            <Avatar src={profileImage || ''}>{!profileImage && <UserIcon fontSize="inherit" />}</Avatar>

            <Box className="text-box">
              <Typography variant="h6" className="username-text">
                {username}
                <CopyIcon />
              </Typography>
              <Typography component="span" className="date-time-text">
                {dayjs(createdAt).format('YYYY-MM-DD HH:mm')}
              </Typography>
            </Box>
          </Box>

          <Box className="bet-statistics-box">
            <Box className="text-box">
              <Typography component="span" className="label-text">
                Stake
              </Typography>
              <Box display="flex" alignItems="center" gap={0.5}>
                <Typography variant="h6" className="text">
                  {stake?.toFixed(2)}
                </Typography>
                {Currency?.symbol && (
                  <Box component="img" src={Currency.symbol} alt="Currency" sx={{ width: 16, height: 16 }} />
                )}
              </Box>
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
              <Box display="flex" alignItems="center" gap={0.5}>
                <Typography variant="h6" className="text">
                  {(stake * price).toFixed(2)}
                </Typography>
                {Currency?.symbol && (
                  <Box component="img" src={Currency.symbol} alt="Currency" sx={{ width: 16, height: 16 }} />
                )}
              </Box>
            </Box>
          </Box>
        </Box>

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
                        {subBet?.Market?.marketName?.en}
                      </Typography>
                    </Box>

                    <Typography component="span" className="date-time-text">
                      {dayjs(createdAt).format('YYYY-MM-DD HH:mm')}
                    </Typography>

                    <Box className="winner-team-box">
                      <Typography variant="h6" className="winner-team-name">
                        {subBet?.outcome?.marketOutcome?.outcomeName?.en === '{$competitor1}'
                          ? subBet?.homeTeam?.teamName?.en
                          : subBet?.outcome?.marketOutcome?.outcomeName?.en === '{$competitor2}'
                            ? subBet?.awayTeam?.teamName?.en
                            : subBet?.outcome?.marketOutcome?.outcomeName?.en}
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
              <Typography component="span" className="text-right">
                {stake?.toFixed(2)}
                <Box className="currency-name-box">
                  <img src={Currency?.symbol || ''} alt="Currency" />
                </Box>
              </Typography>
            </Box>

            <Box className="text-box">
              <Typography component="span" className="text-left">
                Est. Payout
              </Typography>
              <Typography component="span" className="text-right">
                {(stake * price).toFixed(2)}
                <Box className="currency-name-box">
                  <img src={Currency?.symbol || ''} alt="Currency" />
                </Box>
              </Typography>
            </Box>
          </Box>
        </Card>

        <Box className="bottom-btn-box">
          <CustomButton buttonType="tertiary">Add 1 bet to my Bet Slip</CustomButton>
        </Box>
      </BetDetailModalWrapper>
    </CustomModalDialog>
  );
};

export default BetDetailModal;
