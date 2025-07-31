import { Box, styled } from '@mui/material';

const RewardsWrapper = styled(Box)({
  '& .rewards-wrap': {
    marginBottom: '28px',

    '& .MuiTabs-root': {
      minHeight: 'unset',
      marginBottom: '8px',

      '& .MuiTabScrollButton-root': {
        backgroundColor: '#2c2c2c',
        borderRadius: '2px',
        color: '#ffffff',
        '&.MuiTabScrollButton-horizontal': {
          width: '10px',
          height: '18px',
          marginTop: 'auto',
          marginBottom: 'auto',
          '&:first-of-type': {
            marginRight: '4px',
          },
          '&:last-of-type': {
            marginLeft: '4px',
          },
        },
        '&.Mui-disabled': {
          display: 'none',
        },
      },

      '& .MuiTabs-flexContainer': {
        gap: '4px',
        padding: '0 4px',
      },

      '& .MuiTab-root': {
        minHeight: 'unset',
        backgroundColor: 'transparent',
        borderRadius: '1px',
        padding: '4px 8px',
        transform: 'skewX(-24deg)',
        color: '#ccc',
        transition: 'all 0.3s ease',

        '&.copper-reward': { background: 'linear-gradient(45deg, #b87333, #daa520)' },
        '&.bronze-reward': { background: 'linear-gradient(45deg, #cd7f32, #c49e6c)' },
        '&.silver-reward': { background: 'linear-gradient(45deg, #c0c0c0, #f0f0f0)' },
        '&.gold-reward': { background: 'linear-gradient(45deg, #ffd700, #ffec8b)' },
        '&.platinum-reward': { background: 'linear-gradient(45deg, #e5e4e2, #f7f7f7)' },
        '&.jade-reward': { background: 'linear-gradient(45deg, #00a86b, #66cdaa)' },
        '&.diamond-reward': { background: 'linear-gradient(45deg, #b9f2ff, #e0ffff)' },
        '&.aether-reward': { background: 'linear-gradient(45deg, #c9bfff, #f0f8ff)' },
        '&.void-reward': { background: 'linear-gradient(45deg, #0d0d0d, #2e2e2e)' },
        '&.chairman-reward': { background: 'linear-gradient(45deg, #8b0000, #a52a2a)' },

        '&.Mui-selected': {
          color: '#ffffff',
          '& svg': {
            fill: '#ffffff',
          },
        },

        '& .MuiTypography-h6': {
          fontFamily: 'Aeonik-Bold',
          fontSize: '10px',
          fontWeight: 700,
          fontStyle: 'italic',
          color: '#ffffff',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          lineHeight: '10px',
          transform: 'skewX(24deg)',
        },

        '& .img-box': {
          width: '10px',
          height: '10px',
          marginRight: '5px',
          transform: 'skewX(24deg)',
          '& img': {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          },
        },

        '& svg': {
          width: '10px',
          height: '10px',
          fill: '#ffffff',
        },
      },

      '& .MuiTabs-indicator': {
        display: 'none',
      },
    },

    '& .rewards-grid-wrap': {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '8px',
    },
  },

  // Breakpoints
  '@media (max-width: 1536px)': {
    '& .rewards-wrap .rewards-grid-wrap': {
      gridTemplateColumns: 'repeat(2, 1fr)',
    },
  },

  '@media (max-width: 960px)': {
    '& .rewards-wrap .rewards-grid-wrap .MuiCard-root.total-rewards-card .MuiCardContent-root .text-grid .text-box .text':
      {
        fontSize: '9px',
        lineHeight: '10px',
      },
  },

  '@media (max-width: 600px)': {
    '& .rewards-wrap .rewards-grid-wrap': {
      gridTemplateColumns: 'repeat(1, 1fr)',
    },
  },
});

export default RewardsWrapper;
