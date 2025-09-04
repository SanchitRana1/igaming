import { Box, styled } from '@mui/material';

const UserRankingCardWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.spacing(35.75),
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'flex-start',
  flexWrap: 'wrap',
  gap: theme.spacing(1),
  padding: theme.spacing(2.5, 0),

  '.card-img-box': {
    width: theme.spacing(6),
    minWidth: theme.spacing(6),
    height: theme.spacing(6),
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

  '.card-text-box': {
    width: 'fit-content',
    flexGrow: 1,
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexDirection: 'column',
    gap: theme.spacing(0.25),

    '.welcome-text': {
      width: '100%',
      color: theme.palette.white.main,
      fontSize: theme.spacing(1),
      fontWeight: 500,
      lineHeight: 1.4,
    },

    '.user-name-text': {
      width: '100%',
      color: theme.palette.secondary.main,
      fontSize: theme.spacing(1.5),
      fontWeight: 500,
      lineHeight: 1.4,
      display: 'block',
    },

    '.wagered-wrap': {
      width: '100%',
      backgroundColor: `rgba(${theme.palette.black.mainOpacity}, 0.3)`,
      borderRadius: theme.spacing(0.5),
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      flexDirection: 'column',
      gap: theme.spacing(0.5),
      padding: theme.spacing(0.75),
      margin: theme.spacing(0.25, 0),

      '.wagered-box': {
        width: '100%',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),
      },

      '.wagered-label-text': {
        color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
      },

      '.wagered-text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(1),
        fontWeight: 500,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        img: {
          width: theme.spacing(1.125),
          minWidth: theme.spacing(1.125),
          height: theme.spacing(1.125),
          objectFit: 'contain',
          objectPosition: 'center',
        },
      },
    },

    '.progress-text, .rank-text': {
      width: '100%',
      color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
      fontSize: theme.spacing(0.875),
      fontWeight: 400,
      lineHeight: 1.4,
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.5),

      '.text': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),
      },

      img: {
        width: theme.spacing(1.125),
        minWidth: theme.spacing(1.125),
        height: theme.spacing(1.125),
        objectFit: 'contain',
        objectPosition: 'center',
      },
    },
  },

  '.para-text': {
    width: '100%',
    color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
    fontSize: theme.spacing(0.875),
    fontWeight: 400,
    lineHeight: 1.4,
  },

  [theme.breakpoints.down('lg')]: {},

  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2.5, 0, 1.5),

    '.title-text': {
      fontSize: theme.spacing(1.75),
    },
  },

  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1, 0),

    '.card-img-box': {
      width: theme.spacing(5),
      minWidth: theme.spacing(5),
      height: theme.spacing(5),
    },

    '.card-text-box': {
      width: '100%',

      '.welcome-text': {
        fontSize: theme.spacing(0.875),
      },

      '.user-name-text': {
        fontSize: theme.spacing(1.25),
      },

      '.wagered-wrap': {
        '.wagered-label-text': {
          fontSize: theme.spacing(0.75),
        },

        '.wagered-text': {
          fontSize: theme.spacing(0.875),

          img: {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
          },
        },
      },

      '.progress-text, .rank-text': {
        fontSize: theme.spacing(0.75),

        '.text': {
          fontSize: theme.spacing(0.75),
        },

        img: {
          width: theme.spacing(1),
          minWidth: theme.spacing(1),
          height: theme.spacing(1),
        },
      },
    },

    '.title-text': {
      fontSize: theme.spacing(1.125),
    },
  },
}));

export default UserRankingCardWrapper;
