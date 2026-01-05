import { Box, styled } from '@mui/material';

const TipDistributionWrapper = styled(Box)(({ theme }) => ({
  '&.tip-distribution-wrapper': {
    width: '100%',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: theme.spacing(0.625),
    padding: theme.spacing(0.5, 0.625),

    '.tip-distribution-header-wrap': {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(0.75),

      '.tip-distribution-header-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        '.icon-box': {
          width: theme.spacing(1.75),
          minWidth: theme.spacing(1.75),
          height: theme.spacing(1.75),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          svg: {
            width: '100%',
            height: '100%',
            fill: theme.palette.secondary.main,
          },
        },

        '.text': {
          color: theme.palette.secondary.main,
          fontSize: theme.spacing(1),
          fontWeight: 600,
          lineHeight: 1.1,
        },
      },

      '.total-amount-box': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.125),

        '.amount-text': {
          color: theme.palette.secondary.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.1,
          textAlign: 'right',
        },

        '.label-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.1,
          textAlign: 'right',
          whiteSpace: 'nowrap',
        },
      },
    },

    '.tip-distribution-box': {
      width: '100%',
      backgroundColor: theme.palette.tertiary.main,
      borderRadius: theme.spacing(0.5),
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.25),

      '.tip-distribution-list-item': {
        width: '100%',
        backgroundColor: theme.palette.cetaceanBlue.main,
        borderRadius: theme.spacing(0.25),
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(0.5),
        padding: theme.spacing(0.5, 0.75),

        '.user-box': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),

          '.user-icon-box': {
            width: theme.spacing(1.125),
            minWidth: theme.spacing(1.125),
            height: theme.spacing(1.125),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            'svg, img': {
              width: '100%',
              height: '100%',
            },

            svg: {
              fill: theme.palette.white.main,
            },

            img: {
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },

          '.user-text': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.4,
          },
        },

        '.amount-text': {
          color: theme.palette.coolGrey.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
        },
      },
    },
  },

  [theme.breakpoints.down('xl')]: {},

  [theme.breakpoints.down('lg')]: {},

  [theme.breakpoints.down('md')]: {},
}));

export default TipDistributionWrapper;
