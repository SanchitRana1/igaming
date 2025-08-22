import { Box, styled } from '@mui/material';

const SportCardWrapper = styled(Box)(({ theme }) => ({
  '&.sport-card': {
    width: '100%',
    height: '100%',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.5),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.25),
    overflow: 'hidden',
    padding: theme.spacing(1),
    position: 'relative',
    transition: '300ms all ease-in-out',

    '.sport-card-header': {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(0.75),

      '.sport-name': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        overflow: 'hidden',
      },

      '.live-label': {
        width: 'fit-content',
        minHeight: theme.spacing(1.25),
        backgroundColor: theme.palette.danger.main,
        borderRadius: theme.spacing(1.25),
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.625),
        fontWeight: 500,
        lineHeight: 1.2,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: theme.spacing(0.25),
        padding: theme.spacing(0.25, 0.5),

        svg: {
          width: theme.spacing(0.375),
          height: theme.spacing(0.375),
          fill: theme.palette.white.main,
        },
      },
    },

    '.sport-card-body': {
      width: '100%',

      '.sport-details-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        gap: theme.spacing(0.75),
      },

      '.team-content-box, .score-content-box': {
        width: 'calc(100% / 3)',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.5),
      },

      '.team-content-box': {
        '.team-logo-box': {
          width: theme.spacing(3),
          minWidth: theme.spacing(3),
          height: theme.spacing(3),
          overflow: 'hidden',

          svg: {
            width: '100%',
            height: '100%',
            fill: theme.palette.white.main,
          },

          img: {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
            filter:
              'brightness(0) saturate(100%) invert(88%) sepia(0%) saturate(5960%) hue-rotate(58deg) brightness(114%) contrast(95%)',
          },
        },

        '.team-name': {
          width: '100%',
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          marginTop: 'auto',
        },
      },

      '.score-content-box': {
        '.score-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(2.125),
          fontWeight: 600,
          lineHeight: 1,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          filter: `drop-shadow(0 0 15px ${theme.palette.sunglow.main})`,
          marginTop: 'auto',
          marginBottom: 'auto',
        },

        '.score-subtext': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 600,
          lineHeight: 1.4,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
          marginTop: 'auto',
        },
      },
    },

    '.sport-card-footer': {
      width: '100%',
      marginTop: 'auto',

      '.odds-btn-wrap': {
        '--odds-markets-count': theme.spacing(3.125),
        display: 'flex',
        justifyContent: 'space-between',
        gap: theme.spacing(0.25),

        '.odds-btn-box': {
          width: `calc(100% - var(--odds-markets-count) - ${theme.spacing(0.25)})`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(0.125),
        },

        '.base-btn': {
          height: '100% !important',
          display: 'flex',
          justifyContent: 'center !important',
          alignItems: 'center !important',
          flexDirection: 'column !important',
          gap: theme.spacing(0.25),
          padding: `${theme.spacing(0.5, 0.75)} !important`,

          span: {
            width: '100%',
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1,
            textAlign: 'left',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',

            '&.odds-value-text': {
              color: theme.palette.secondary.main,
              fontWeight: 600,
            },
          },

          '&.bet-place': {
            backgroundColor: `${theme.palette.primary.main} !important`,
          },

          '&.all-market-btn, &.locked-market-btn': {
            justifyContent: 'center !important',
            alignItems: 'center !important',
            flexDirection: 'row !important',
          },
        },

        '.odds-markets-count-box': {
          width: 'var(--odds-markets-count)',

          '.base-btn': {
            width: '100% !important',
            height: '100% !important',
            justifyContent: 'center !important',
            alignItems: 'center !important',
          },
        },
      },
    },
  },
}));

export default SportCardWrapper;
