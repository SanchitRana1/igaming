import { Box, styled } from '@mui/material';

const GamesFilterWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(2)} auto`,

  '.games-filter-section': {
    '.games-filter-wrap': {
      '.games-filter-box': {
        display: 'flex',
        justifyContent: 'space-between',
        gap: theme.spacing(1),

        '.filter-box': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.75),

          '.label-text-box': {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: theme.spacing(0.5),

            '.icon-box': {
              width: theme.spacing(1),
              minWidth: theme.spacing(1),
              height: theme.spacing(1),
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',

              svg: {
                width: 'inherit',
                height: 'inherit',
                fill: theme.palette.white.main,
              },
            },

            '.label-text': {
              color: theme.palette.white.main,
              fontSize: theme.spacing(0.875),
              fontWeight: 400,
              lineHeight: 1.4,
              whiteSpace: 'nowrap',
            },
          },

          '.custom-menu-dropdown-box': {
            '.base-btn': {
              paddingLeft: `${theme.spacing(0.625)} !important`,
              paddingRight: `${theme.spacing(0.625)} !important`,
            },
          },
        },
      },
    },
  },
}));

export default GamesFilterWrapper;
