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
            // background: `conic-gradient(from 180deg, ${theme.palette.frenchSkyBlue.main}, ${theme.palette.liberty.main})`,
            borderRadius: theme.spacing(0.25),
            textAlign: 'center',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            span: {
              fontSize: theme.spacing(1),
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
