import { Box, styled } from '@mui/material';

const InnerTabsWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '.tabs-wrapper': {
    '.tabs-box': {
      flexDirection: 'column',

      '.MuiTabs-root': {
        width: 'fit-content',
        maxWidth: 'unset',
        minHeight: theme.spacing(3),
        backgroundColor: theme.palette.cetaceanBlue.main,
        borderRadius: theme.spacing(1.5),
        padding: theme.spacing(0.25),
        position: 'static',

        '.MuiButtonBase-root.MuiTab-root': {
          '--tab-btn-color': theme.palette.white.main,
          minHeight: theme.spacing(2.5),
          borderRadius: theme.spacing(1.25),
          color: 'var(--tab-btn-color)',
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1,
          textTransform: 'capitalize',
          textAlign: 'center',
          justifyContent: 'center',
          gap: theme.spacing(0.625),
          padding: theme.spacing(0.5, 0.875),
          transition: '200ms all ease-in-out',

          '.MuiTab-iconWrapper': {
            width: theme.spacing(1.125),
            height: theme.spacing(1.125),
            fill: 'var(--tab-btn-color)',
            margin: theme.spacing(0),
            transition: '200ms all ease-in-out',
          },
        },

        '.MuiTabs-flexContainer': {
          gap: theme.spacing(0.5),
        },

        '.MuiTabs-scroller': {
          zIndex: 0,

          '.MuiTabs-indicator': {
            width: '100%',
            height: '100%',
            // background: `conic-gradient(from 180deg, ${theme.palette.frenchSkyBlue.main}, ${theme.palette.liberty.main})`,
            background: `conic-gradient(from 180deg, ${theme.palette.indigo.main})`,
            borderBottom: `${theme.spacing(0)} !important`,
            borderRadius: theme.spacing(1.25),
            zIndex: -1,
          },
        },

        '.MuiTabScrollButton-root': {
          transition: '200ms all ease-in-out',

          '&.Mui-disabled': {
            display: 'none',
          },
        },
      },

      '.MuiAccordion-root.accordion': {
        '.accordion-body': {
          backgroundColor: theme.palette.cetaceanBlue.main,

          '.card-deposit-method': {
            backgroundColor: theme.palette.tertiary.main,

            '.img-box': {
              backgroundColor: theme.palette.cetaceanBlue.main,
            },
          },
        },
      },
    },
  },
}));

export default InnerTabsWrapper;
