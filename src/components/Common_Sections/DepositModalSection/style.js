import { Box, styled } from '@mui/material';

const DepositModalWrapper = styled(Box)(({ theme }) => ({
  '.tabs-wrapper': {
    width: '100%',

    '.tabs-box': {
      '.tabs-nav-box': {
        marginBottom: theme.spacing(0),

        '.MuiTabs-root': {
          backgroundColor: theme.palette.cetaceanBlue.main,
          borderRadius: theme.spacing(0),

          '.MuiButtonBase-root.MuiTab-root': {
            borderRadius: theme.spacing(0.25),
            flexGrow: 1,

            '&.Mui-selected': {
              '--tab-btn-color': theme.palette.oxfordBlue.main,
            },
          },

          '.MuiTabs-scroller': {
            borderRadius: theme.spacing(0.25),

            '.MuiTabs-indicator': {
              height: '100%',
              background: 'none',
              backgroundColor: theme.palette.secondary.main,
              borderBottom: `3px solid ${theme.palette.secondary.main}`,
              borderRadius: theme.spacing(0.25),
            },
          },
        },
      },

      '.custom-tab-panel': {
        padding: theme.spacing(0.625, 0.625, 0),
        marginBottom: theme.spacing(0.75),
      },
    },

    '&.child-tabs': {
      '.tabs-box': {
        '.tabs-nav-box': {
          marginBottom: theme.spacing(1.25),

          '.MuiTabs-root': {
            backgroundColor: theme.palette.oxfordBlue.main,
            borderRadius: theme.spacing(1.5),
            padding: theme.spacing(0.25),

            '.MuiButtonBase-root.MuiTab-root': {
              borderRadius: theme.spacing(1.25),
              flexGrow: 1,

              '&.Mui-selected': {
                '.label-text': {
                  color: 'var(--tab-btn-color)',
                },
              },
            },

            '.MuiTabs-scroller': {
              '.MuiTabs-indicator': {
                height: '100%',
                // background: `conic-gradient(from 180deg, ${theme.palette.frenchSkyBlue.main}, ${theme.palette.liberty.main})`,
                background: `conic-gradient(from 180deg, ${theme.palette.indigo.main})`,
                backgroundColor: 'none',
                borderBottom: 'none',
                borderRadius: theme.spacing(1.25),
              },
            },
          },
        },

        '.custom-tab-panel': {
          padding: theme.spacing(0),
          marginBottom: theme.spacing(0),
        },
      },
    },
  },

  '.crypto-tab-content-wrapper, .fiat-tab-content-wrapper, .tip-tab-content-wrapper': {
    backgroundColor: theme.palette.cetaceanBlue.main,
    borderRadius: theme.spacing(0.5),
    padding: theme.spacing(0.75),
  },
}));

export default DepositModalWrapper;
