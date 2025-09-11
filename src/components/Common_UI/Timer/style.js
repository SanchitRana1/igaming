import { Box, styled } from '@mui/material';

const TimerWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  margin: `${theme.spacing(0)}`,

  '.timer-wrap': {
    '.timer-box': {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      gap: theme.spacing(0.75),

      '.timer-digit-box': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        flexDirection: 'column',

        '.digit-text': {
          width: theme.spacing(4),
          minWidth: theme.spacing(4),
          height: theme.spacing(4),
          backgroundColor: theme.palette.cetaceanBlue.main,
          borderRadius: theme.spacing(0.625),
          color: theme.palette.white.main,
          fontSize: theme.spacing(1.25),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'center',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: theme.spacing(0.75),
        },

        '.digit-label-text': {
          width: theme.spacing(3.125),
          height: theme.spacing(1.125),
          backgroundColor: theme.palette.primary.main,
          borderRadius: theme.spacing(0.25),
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 400,
          lineHeight: 1,
          textAlign: 'center',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: theme.spacing(-0.563),
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.timer-wrap': {
      '.timer-box': {
        gap: theme.spacing(0.375),

        '.timer-digit-box': {
          '.digit-text': {
            width: theme.spacing(3),
            minWidth: theme.spacing(3),
            height: theme.spacing(3),
            borderRadius: theme.spacing(0.5),
            fontSize: theme.spacing(1),
            padding: theme.spacing(0.5),
          },

          '.digit-label-text': {
            width: theme.spacing(2.25),
            height: theme.spacing(1),
            fontSize: theme.spacing(0.625),
            marginTop: theme.spacing(-0.5),
          },
        },
      },
    },
  },
}));

export default TimerWrapper;
