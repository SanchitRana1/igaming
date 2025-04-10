import { Box, styled } from "@mui/material";

const BetSlipWrapper = styled(Box)(({ theme }) => ({
  width: '100%',  
  maxWidth: theme.layoutComponent.betSlipWidth,
  height: '100dvh',
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `-1px 0 ${theme.palette.policeBlue.main}`,
  zIndex: 51,
  overflow: 'hidden',
  position: 'fixed',
  top: theme.spacing(0),
  right: '-100%',
  // right: theme.spacing(0),
  transition: '200ms all ease-in-out',

  '.bet-slip-wrap': {
    height: 'inherit',
    overflow: 'hidden',

    '.bet-slip-header': {
      width: '100%',
      height: theme.layoutComponent.headerHeight,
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

      '.menu-btn-box': {
        height: '100%',
        backgroundColor: theme.palette.oxfordBlue.main,
        display: 'flex',
        alignItems: 'center',
        zIndex: 1,

        button: {
          width: `${theme.spacing(2.75)} !important`,
          minWidth: `${theme.spacing(2.75)} !important`,
          height: `${theme.spacing(2.75)} !important`,
          borderRadius: `${theme.spacing(1.375)} !important`,
        },
      },
    },

    '.bet-slip-body': {
      height: `calc(100% - ${theme.layoutComponent.headerHeight})`,
      backgroundColor: theme.palette.oxfordBlue.main,
      overflowY: 'auto',
      zIndex: 0,
      margin: `${theme.spacing(0)} auto`,
      position: 'relative',
      scrollbarWidth: 'none',

      '.bet-slip-body-inner': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexDirection: 'column',
        gap: theme.spacing(0.75),
        padding: theme.spacing(1, 0.75),
      },
    },
  },

  '&.bet-slip-open': {
    right: theme.spacing(0),

    '.bet-slip-wrap': {
      '.bet-slip-body': {
      },
    },
  },

  [theme.breakpoints.down('xl')]: {
  },

  [theme.breakpoints.down('lg')]: {
  },
}));

export default BetSlipWrapper;
