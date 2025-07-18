import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
  Divider,
  Grid,
  Card,
  CardContent,
  Avatar,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import dayjs from 'dayjs';
import UserIcon from '@mui/icons-material/Person';

const BetDetailModal = ({ bet, onClose }) => {
  const theme = useTheme();
  const { username, stake, price, createdAt, profileImage, isMultiple, fullData } = bet || {};
  const { Bets = [] } = fullData || {};

  return (
    <Dialog open onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          bgcolor: theme.palette.background.default,
          borderBottom: `1px solid ${theme.palette.divider}`,
          py: 2,
        }}
      >
        <Typography variant="h6" fontWeight={700} color="primary">
          🧾 Bet Details
        </Typography>
        <IconButton onClick={onClose} size="small" sx={{ color: theme.palette.text.primary }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ bgcolor: theme.palette.background.default, p: 3 }}>
        <Box display="flex" alignItems="center" gap={2} mb={4}>
          <Avatar
            src={profileImage || ''}
            sx={{
              bgcolor: theme.palette.primary.main,
              width: 56,
              height: 56,
              fontSize: 28,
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

        <Grid container spacing={3}>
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

        {isMultiple && Bets.length > 0 && (
          <>
            <Divider sx={{ my: 4 }} />

            <Typography variant="h6" fontWeight={700} gutterBottom color="primary">
              🎯 Bets ({Bets.length})
            </Typography>

            <Grid container spacing={3}>
              {Bets.map((subBet, index) => (
                <Grid item xs={12} sm={6} key={index}>
                  <Card
                    variant="outlined"
                    sx={{
                      bgcolor: theme.palette.background.paper,
                      borderRadius: 2,
                      transition: '0.3s',
                      boxShadow: theme.shadows[2],
                      '&:hover': {
                        boxShadow: theme.shadows[6],
                      },
                    }}
                  >
                    <CardContent>
                      <Typography variant="subtitle2" fontWeight={600} gutterBottom color="text.primary">
                        {subBet?.homeTeam?.teamName?.en} vs {subBet?.awayTeam?.teamName?.en}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Market: <strong>{subBet?.marketName?.en}</strong>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Selection: <strong>{subBet?.selectionName?.en}</strong>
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
      </DialogContent>
    </Dialog>
  );
};

export default BetDetailModal;
