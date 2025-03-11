import { Box, styled } from '@mui/material';

const ReferralStepsDemoWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(3.75, 0),

  '.referral-steps-demo-section': {
    '.referral-steps-demo-wrap': {
      '.heading-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(1.75),
        fontWeight: 600,
        lineHeight: 1.4,
        marginBottom: theme.spacing(1.25),
      },

      '.referral-steps-demo-box': {
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'space-between',
        gap: theme.spacing(1.25),
        padding: theme.spacing(1.5),

        '.text-wrap': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: theme.spacing(1.75),

          '.text-box': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.25),

            '.step-label-text, .step-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(1.25),
              fontWeight: 500,
              lineHeight: 1.4,
            },
          },
        },

        '.referral-steps-video-box': {
          width: '100%',
          maxWidth: theme.spacing(46.813),
          backgroundColor: theme.palette.indigoRainbow.main,
          borderRadius: theme.spacing(1),
          aspectRatio: '749/400',
          lineHeight: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',

          '&>*:not(svg)': {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },

          svg: {
            width: '100%',
            maxWidth: theme.spacing(6.25),
            height: '100%',
            maxHeight: theme.spacing(6.25),
            fill: theme.palette.queenBlue.main,
          },
        },
      },
    },
  },
}));

export default ReferralStepsDemoWrapper;
