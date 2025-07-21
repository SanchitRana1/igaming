import React from 'react';
import { Box, Typography, Divider, Grid, Card, CardContent, Avatar, useTheme, useMediaQuery } from '@mui/material';
import dayjs from 'dayjs';
import UserIcon from '@mui/icons-material/Person';
import DepositModalWrapper from '../../../../components/Common_Sections/DepositModalSection/style';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';

const BetDetailModal = ({ bet, onClose }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const { username, stake, price, createdAt, profileImage, fullData } = bet || {};
  const { Bets = [] } = fullData || {};
  return (
    <CustomModalDialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      dialogTitleContent="Bet Details"
      customModalDialog="deposit-modal-dialog"
    >
      <DepositModalWrapper
        className="deposit-modal-wrapper"
        sx={{
          p: isMobile ? 2 : 3,
        }}
      >
        <Box display="flex" alignItems="center" gap={2} mb={isMobile ? 3 : 4}>
          <Avatar
            src={profileImage || ''}
            sx={{
              bgcolor: theme.palette.primary.main,
              width: 48,
              height: 48,
              fontSize: 24,
            }}
          >
            {!profileImage && <UserIcon fontSize="inherit" />}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" fontWeight={700}>
              {username}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {dayjs(createdAt).format('YYYY-MM-DD HH:mm')}
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={2} mb={3}>
          <Grid item xs={12} sm={4}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Stake
            </Typography>
            <Typography variant="h6" fontWeight={700} color="primary">
              ${stake?.toFixed(2)}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Total Odds
            </Typography>
            <Typography variant="h6" fontWeight={700} color="secondary">
              {price?.toFixed(2)}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Payout
            </Typography>
            <Typography variant="h6" fontWeight={700} color="success.main">
              ${(stake * price).toFixed(2)}
            </Typography>
          </Grid>
        </Grid>

        {Bets.length > 0 && (
          <>
            <Divider sx={{ my: isMobile ? 3 : 4 }} />

            <Typography variant="h6" fontWeight={700} gutterBottom color="primary">
              🎯 Bets ({Bets.length})
            </Typography>

            <Grid container spacing={2}>
              {Bets.map((subBet, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Card
                    variant="outlined"
                    sx={{
                      bgcolor: theme.palette.tertiary.main,
                      borderRadius: 2,
                      transition: '0.3s',
                      boxShadow: theme.shadows[1],
                      '&:hover': {
                        boxShadow: theme.shadows[4],
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2 }}>
                      <Typography variant="subtitle2" fontWeight={600} gutterBottom color="text.primary">
                        {subBet?.homeTeam?.teamName?.en} vs {subBet?.awayTeam?.teamName?.en}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Market: <strong>{subBet?.Market?.marketName?.en}</strong>
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Selection:{' '}
                        <strong>
                          {subBet?.outcome?.marketOutcome?.outcomeName?.en === '{$competitor1}'
                            ? subBet?.homeTeam?.teamName?.en
                            : subBet?.outcome?.marketOutcome?.outcomeName?.en === '{$competitor2}'
                              ? subBet?.awayTeam?.teamName?.en
                              : subBet?.outcome?.marketOutcome?.outcomeName?.en}
                        </strong>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Odds: <strong>{subBet?.price?.toFixed(2)}</strong>
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </DepositModalWrapper>
    </CustomModalDialog>
  );
};

export default BetDetailModal;
