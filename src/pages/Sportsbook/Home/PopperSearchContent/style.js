import { Box, styled } from '@mui/material';

const PopperSearchContentWrapper = styled(Box)(({ theme }) => ({
  '&.popper-search-content-wrapper': {
    width: '100%',

    '.tabs-wrapper.popper-search-content-tabs-wrapper': {
      margin: `${theme.spacing(0)} !important`,

      '.tabs-box': {
        '.MuiTabs-root': {
          backgroundColor: theme.palette.cetaceanBlue.main,
        },
      },
    },

    '.popper-search-content-markets-section': {
      width: '100%',
      borderBottom: `1px solid ${theme.palette.darkElectricBlue.main}`,
      display: 'flex',
      flexDirection: 'column',
      padding: theme.spacing(1, 0.75, 0.75),
      gap: theme.spacing(1),

      '.popper-search-content-markets-box': {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(1),

        '.odds-teams-name-wrap': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: theme.spacing(0.75),

          '.odds-teams-name-box': {
            display: 'flex',
            alignItems: 'flex-start',
            flexDirection: 'column',
            gap: theme.spacing(0.5),
            overflow: 'hidden',

            '.text-box': {
              width: '100%',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              gap: theme.spacing(0.5),
              overflow: 'hidden',

              '.odds-team-name': {
                color: theme.palette.white.main,
                fontSize: theme.spacing(0.875),
                fontWeight: 600,
                lineHeight: 1.4,
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                gap: theme.spacing(0.25),
                overflow: 'hidden',
                position: 'relative',
              },
            },
          },
        },

        '.status-text': {
          color: theme.palette.vistaBlue.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 500,
          lineHeight: 1.4,
        },

        '.custom-breadcrumbs-wrapper': {
          margin: theme.spacing(0, -0.5),

          '.breadcrumbs-box': {
            '.MuiBreadcrumbs-ol': {
              minHeight: 'unset',

              li: {
                minHeight: 'unset',
                padding: theme.spacing(0, 0.5),
              },
            },
          },
        },
      },
    },
  },
}));

export default PopperSearchContentWrapper;
