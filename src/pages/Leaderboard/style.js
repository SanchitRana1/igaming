import { Box, styled } from '@mui/material';

const LeaderboardWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),

  '.leaderboard-page-wrap': {
    '.leaderboard-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.leaderboard-wrap': {
        '.leaderboard-box': {
          '.xp-box': {
            display: 'flex',
            alignItems: 'center',
            // justifyContent: 'center',
            // background: `conic-gradient(from 180deg, ${theme.palette.frenchSkyBlue.main}, ${theme.palette.liberty.main})`,
            borderRadius: theme.spacing(0.25),
            textAlign: 'center',
            padding: theme.spacing(0.7, 0.75),
            width: '50%',
            margin: '0 auto',
            span: {
              fontSize: '1rem', // ~20px
            },
          },
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.leaderboard-page-wrap': {
      '.leaderboard-section': {
        '.leaderboard-wrap': {
          '.leaderboard-box': {},
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.leaderboard-page-wrap': {
      '.leaderboard-section': {
        '.leaderboard-wrap': {
          '.leaderboard-box': {},
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.leaderboard-page-wrap': {
      '.leaderboard-section': {
        '.leaderboard-wrap': {
          '.leaderboard-box': {},
        },
      },
    },
  },
}));

export default LeaderboardWrapper;
