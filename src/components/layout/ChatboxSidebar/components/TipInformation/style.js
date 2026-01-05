import { Box, styled } from '@mui/material';

const TipInformationWrapper = styled(Box)(({ theme }) => ({
  '&.tip-information-wrapper': {
    width: '100%',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: theme.spacing(0.375),
    padding: theme.spacing(0.5, 0.625),

    '.user-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.5),

      '.user-icon-box': {
        width: theme.spacing(1.25),
        minWidth: theme.spacing(1.25),
        height: theme.spacing(1.25),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        img: {
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },

      '.user-name-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.1,
      },

      '.tip-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.1,
      },

      '.mention-text': {
        color: theme.palette.secondary.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        display: 'inline',
      },
    },

    '.tip-info-btn': {
      justifyContent: 'flex-start !important',
      padding: `${theme.spacing(0.5, 0.75)} !important`,

      '.MuiButton-endIcon': {
        marginLeft: 'auto !important',

        svg: {
          width: `${theme.spacing(0.75)} !important`,
          minWidth: `${theme.spacing(0.75)} !important`,
          height: `${theme.spacing(0.75)} !important`,
          fill: `${theme.palette.coolGrey.main} !important`,
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {},

  [theme.breakpoints.down('lg')]: {},

  [theme.breakpoints.down('md')]: {},
}));

export default TipInformationWrapper;
