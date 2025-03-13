import { Box, styled } from '@mui/material';

const ViewAllWrapper = styled(Box)(({ theme }) => ({
  '.view-all-page-wrap': {
    margin: theme.spacing(0),

    '.view-all-section': {
      width: '100%',
      maxWidth: theme.layoutComponent.containerWidth,
      margin: `${theme.spacing(0)} auto`,

      '.view-all-wrap': {
        '.games-grid-wrap': {
          '.games-grid-box': {
            '--games-grid-number': 8,
            '--games-grid-gap': theme.spacing(0.75),
            display: 'grid',
            gridTemplateColumns: 'repeat(var(--games-grid-number), 1fr)',
            gap: 'var(--games-grid-gap)',
            margin: `${theme.spacing(2)} auto`,
          },

          '.load-more-btn-box': {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            gap: theme.spacing(1),
            margin: `${theme.spacing(2)} auto`,

            '.display-text': {
              color: theme.palette.coolGrey.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 500,
              lineHeight: 1.4,
            },
          },
        },

        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
            },
          },
        },
      },
    },
  },
}));

export default ViewAllWrapper;
