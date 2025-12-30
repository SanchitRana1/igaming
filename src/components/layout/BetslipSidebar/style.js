import { Box, styled } from '@mui/material';
// import CustomTextField from '../../Common_UI/CustomTextField/CustomTextField';

const BetSlipWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.layoutComponent.betSlipWidth,
  height: '100dvh',
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `-1px 0 ${theme.palette.policeBlue.main}`,
  zIndex: 52,
  overflow: 'hidden',
  position: 'fixed',
  top: theme.spacing(0),
  right: `-${theme.layoutComponent.betSlipWidth}`,
  // right: theme.spacing(0),
  transition: '500ms all ease-in-out',

  '.bet-slip-wrap': {
    height: 'inherit',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    flexDirection: 'column',
    overflow: 'hidden',

    '.bet-slip-header': {
      width: '100%',
      height: theme.layoutComponent.headerHeight,
      minHeight: theme.layoutComponent.headerHeight,
      backgroundColor: theme.palette.oxfordBlue.main,
      boxShadow: `0 1px ${theme.palette.policeBlue.main}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      overflow: 'hidden',
      zIndex: 1,
      padding: theme.spacing(0.5, 0.75),
      position: 'sticky',
      top: theme.spacing(0),

      '.header-text-box': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: theme.spacing(0.5),

        svg: {
          width: theme.spacing(1.125),
          height: theme.spacing(1.125),
          fill: theme.palette.white.main,
        },

        '.header-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(1),
          fontWeight: 500,
          lineHeight: 1.4,
        },
      },

      '.custom-menu-dropdown-box': {
        '.text-btn': {
          padding: `${theme.spacing(0)} !important`,

          '&:hover': {
            backgroundColor: `transparent !important`,
          },

          '&:hover:not(:disabled)': {
            transform: 'none !important',
          },

          '&:active:not(:disabled)': {
            transform: 'none !important',
          },
        },
      },

      '.switch': {
        display: 'flex',
        alignItems: 'center',
        marginTop: theme.spacing(1),
      },

      '.close-btn-box': {
        height: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        display: 'flex',
        alignItems: 'center',
        zIndex: 1,

        button: {
          svg: {
            width: `${theme.spacing(1)} !important`,
            height: `${theme.spacing(1)} !important`,
          },
        },
      },
    },

    '.bet-slip-sub-header': {
      width: '100%',

      '.btn-tabs-box': {
        padding: theme.spacing(0.5, 0.75),

        '.tabs-wrapper': {
          '.tabs-box': {
            '.MuiTabs-root': {
              width: 'fit-content',
              backgroundColor: theme.palette.tertiary.main,
              marginBottom: theme.spacing(0),
            },
          },
        },
      },

      '.clear-btn-box': {
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: theme.spacing(0.25),
        padding: theme.spacing(0.125, 0.375),
      },

      '.MuiDivider-root': {
        borderColor: theme.palette.policeBlue.main,
      },
    },

    '.bet-slip-body': {
      width: '100%',
      height: `calc(100% - ${theme.layoutComponent.headerHeight})`,
      backgroundColor: theme.palette.oxfordBlue.main,
      flexGrow: '1',
      overflowY: 'auto',
      zIndex: 0,
      padding: theme.spacing(0, 0.75, 1, 0.75),
      margin: `${theme.spacing(0)} auto`,
      position: 'relative',
      scrollbarWidth: 'none',

      '.bet-slip-body-inner': {
        width: '100%',
        height: '100%',
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.75),
      },
    },

    '.bet-slip-footer': {
      width: '100%',
      backgroundColor: theme.palette.oxfordBlue.main,
      borderTop: `1px solid ${theme.palette.policeBlue.main}`,
      padding: theme.spacing(1, 0.75),

      '.bet-place-list-text-wrap': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.375),
        marginBottom: theme.spacing(0.75),

        '.text-box': {
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(0.375),

          '.text-left': {
            color: theme.palette.vistaBlue.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 500,
            lineHeight: 1.2,
            textAlign: 'left',
            display: 'block',
          },

          '.text-right': {
            color: theme.palette.white.main,
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.2,
            textAlign: 'right',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: theme.spacing(0.375),

            img: {
              width: theme.spacing(1),
              height: theme.spacing(1),
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },
        },
      },
    },
  },

  '&.bet-slip-open': {
    right: theme.spacing(0),
    transition: '500ms all ease-in-out',

    '.bet-slip-wrap': {
      '.bet-slip-body': {},
    },
  },

  [theme.breakpoints.down('xl')]: {
    boxShadow: 'none',
    right: '-100%',

    '&.bet-slip-open': {
      right: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.bet-slip-wrap': {
      '.bet-slip-header': {
        height: theme.layoutComponent.headerHeightSmall,
        minHeight: theme.layoutComponent.headerHeightSmall,
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    maxWidth: 'unset',
    height: `calc(100dvh - ${theme.layoutComponent.mobileNavbarHeight})`,
  },
}));

export default BetSlipWrapper;
