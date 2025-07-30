import { Box, styled } from '@mui/material';

const RankingProgressCardWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.spacing(32.75),

  '.welcome-text-box': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'baseline',
    marginBottom: theme.spacing(1),

    '.welcome-text': {
      width: '100%',
      color: theme.palette.white.main,
      fontSize: theme.spacing(1.25),
      fontWeight: 500,
      lineHeight: 1.4,
    },

    '.user-name-text': {
      width: '100%',
      color: theme.palette.secondary.main,
      fontSize: theme.spacing(1.75),
      fontWeight: 500,
      lineHeight: 1.4,
    },
  },

  '.ranking-progress-card': {
    width: '100%',
    height: '100%',
    backgroundColor: theme.palette.tertiary.main,
    borderRadius: theme.spacing(0.75),
    overflow: 'hidden',

    '.header-box': {
      backgroundColor: theme.palette.tertiary.dark,
      padding: theme.spacing(1),

      '.header-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(1),
        fontWeight: 600,
        lineHeight: 1.4,
      },
    },

    '.body-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      flexDirection: 'column',
      gap: theme.spacing(0.625),
      padding: theme.spacing(1),

      '.progress-text-box, .ranking-text-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: theme.spacing(0.75),

        '.MuiTypography-root': {
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.375),

          img: {
            width: theme.spacing(1.375),
            height: theme.spacing(1.375),
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
      },

      '.progress-text-box': {
        '.wagered-text': {
          color: theme.palette.white.main,
          fontWeight: 700,
          flexWrap: 'wrap',

          span: {
            color: `rgba(${theme.palette.white.mainOpacity}, 0.4)`,
            fontWeight: 700,
          },
        },

        '.progress-text': {
          color: theme.palette.white.main,
          fontWeight: 700,
        },

        '.chip-text': {
          width: 'fit-content',
          minHeight: theme.spacing(1.25),
          backgroundColor: theme.palette.metallicBlue.main,
          borderRadius: theme.spacing(1.25),
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.625),
          fontWeight: 400,
          lineHeight: 1.2,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          display: 'block',
          padding: theme.spacing(0.25, 0.5),
        },
      },

      '.ranking-text-box': {
        '.text': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
          fontWeight: 700,
        },

        '.ranking-text': {
          color: theme.palette.white.main,
          fontWeight: 700,
        },
      },
    },
  },
}));

export default RankingProgressCardWrapper;
