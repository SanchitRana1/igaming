import { Box, styled } from '@mui/material';

const RewardsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .no-reward-box': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    padding: theme.spacing(2),
    '& .label-text': {
      fontFamily: 'Aeonik-Regular',
      color: theme.palette.typographyText.text_02,
      fontSize: theme.spacing(0.875),
      lineHeight: theme.spacing(1),
      letterSpacing: theme.spacing(0.031),
      marginBottom: theme.spacing(2),
    },
    '& .img-box': {
      width: '100%',
      maxWidth: theme.spacing(11.25),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      '& img': {
        width: '100%',
        maxWidth: '100%',
        height: 'auto',
      },
    },
  },
}));

export default RewardsWrapper;
