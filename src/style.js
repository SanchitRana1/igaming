import { Box, styled } from '@mui/material';

const MainLayoutWrapper = styled(Box)(({ theme }) => ({
  minHeight: '100dvh !important',
  backgroundColor: `${theme.palette.solidColor.layoutBg} !important`,
  background: 'url("/assets/images/stock-images/layout-bg.png") !important',
  backgroundRepeat: 'no-repeat !important',
  backgroundSize: '100% 100% !important',
  backgroundPosition: 'center top !important',
  backgroundAttachment: 'fixed !important',
  userSelect: 'text',

  '& .btn-grp': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',

    '& .MuiButtonBase-root': {
      padding: theme.spacing(0.625, 1.5),

      '&:last-child': {
        padding: theme.spacing(0.875, 1.5),
        marginLeft: theme.spacing(-0.25),
      },
    },
  },
}));

const OddsButtonWrapper = styled(Box)(({ theme }) => ({
  '&.odds-button-wrapper': {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'column',
    gap: theme.spacing(0.5),

    '.odds-labels-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      gap: theme.spacing(0.5),

      '.odds-label-text': {
        width: '100%',
        color: theme.palette.vistaBlue.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 500,
        lineHeight: 1.4,
        textAlign: 'center',
      },
    },

    '.odds-btn-grid-box': {
      width: '100%',
      display: 'grid',
      gap: theme.spacing(0.5),

      '&.column-2': {
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      },

      '&.column-3': {
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        padding: theme.spacing(0.5),
      },

      '.base-btn': {
        display: 'flex',
        justifyContent: 'space-between !important',
        alignItems: 'center !important',
        flexDirection: 'row !important',
        gap: theme.spacing(0.5),
        padding: `${theme.spacing(0.5, 0.75)} !important`,

        span: {
          width: 'fit-content',
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1,
          textAlign: 'left',

          '&:not(.odds-value-text)': {
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
          },

          '&.odds-value-text': {
            color: theme.palette.secondary.main,
            fontWeight: 600,
            textAlign: 'right',

            svg: {
              width: theme.spacing(1),
              height: theme.spacing(1),
              opacity: 0.5,
            },
          },
        },

        '&.bet-place': {
          backgroundColor: `${theme.palette.primary.main} !important`,
        },

        '&.all-market-btn, &.locked-market-btn': {
          justifyContent: 'center !important',
          alignItems: 'center !important',
          flexDirection: 'row !important',
        },
      },
    },

    '.slider-box': {
      width: '100%',

      '.slider-label': {
        color: theme.palette.white.main,
        fontSize: theme.spacing(0.875),
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: 'center',
        display: 'block',
      },
    },

    '.select-box': {
      width: '100%',
      marginBottom: theme.spacing(0),

      '.custom-input-field-box': {
        '.MuiFormControl-root.custom-text-field': {
          '.MuiInputBase-root': {
            backgroundColor: `${theme.palette.cetaceanBlue.main} !important`,

            '&:hover': {
              backgroundColor: `rgba(${theme.palette.primary.mainOpacity}, 0.35) !important`,
            },
          },
        },
      },
    },

    '.threshold-compact-row': {
      gridColumn: '1 / -1',
      display: 'flex',
      gap: theme.spacing(1),
      alignItems: 'center',
      flexDirection: 'row',

      '&.mobile': {
        flexDirection: 'column',
      },

      '.threshold-control-box': {
        width: '50%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgb(0, 7, 48)',
        borderRadius: theme.spacing(0.25),
        // minHeight: theme.spacing(3.75),
        padding: theme.spacing(0.3),
        overflow: 'hidden',
      },

      '.threshold-odds-box': {
        width: '50%',
      },

      '.threshold-step-btn': {
        width: theme.spacing(3.5),
        height: '100%',
        // minHeight: theme.spacing(3.5),
        border: 0,
        borderRadius: 0,
        backgroundColor: 'rgba(133, 145, 167, 0.22)',
        color: theme.palette.white.main,
        fontSize: theme.spacing(1.25),
        fontWeight: 600,
        lineHeight: 1,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',

        '&:first-of-type': {
          borderTopLeftRadius: theme.spacing(0.5),
          borderBottomLeftRadius: theme.spacing(0.5),
        },

        '&:last-of-type': {
          borderTopRightRadius: theme.spacing(0.5),
          borderBottomRightRadius: theme.spacing(0.5),
        },

        '&:disabled': {
          opacity: 0.5,
          cursor: 'not-allowed',
        },
      },

      '.threshold-value-text': {
        flex: 1,
        color: theme.palette.white.main,
        fontWeight: 600,
        fontSize: theme.spacing(0.875),
        textAlign: 'center',
        letterSpacing: '0.01em',
      },

      '&.mobile .threshold-control-box, &.mobile .threshold-odds-box': {
        width: '100%',
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '&.odds-button-wrapper': {
      '.odds-btn-grid-box': {
        gap: theme.spacing(0.25),
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '&.odds-button-wrapper': {
      '.odds-btn-grid-box': {
        '&.column-3': {
          gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
        },
      },
    },
  },
}));

const BackButtonWrapper = styled(Box)(({ theme }) => ({
  '&.back-btn-wrapper': {
    width: '100%',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: theme.spacing(0.75),
    margin: `${theme.spacing(0)} auto ${theme.spacing(1.75)}`,
  },
}));

const TrackerHolderWrapper = styled(Box)(({ theme }) => ({
  '--tracker-width': theme.spacing(23.75),
  '--tracker-gap': theme.spacing(2),
  width: '100%',
  maxWidth: theme.layoutComponent.containerWidth,
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'flex-start',
  flexDirection: 'row-reverse',
  gap: 'var(--tracker-gap)',
  margin: `${theme.spacing(0)} auto`,

  '.tracker-wrapper': {
    width: 'var(--tracker-width)',
    minWidth: 'var(--tracker-width)',
    maxHeight: theme.spacing(45),
    position: 'sticky',
    top: `calc(${theme.layoutComponent.headerHeight} + ${theme.spacing(1.25)})`,
  },

  '.single-event-wrapper': {
    width: 'calc(100% - var(--tracker-width) - var(--tracker-gap))',
    maxWidth: 'calc(100% - var(--tracker-width) - var(--tracker-gap))',
  },

  [theme.breakpoints.down('lg')]: {
    '--tracker-width': '100%',
    flexDirection: 'column',

    '.tracker-wrapper': {
      margin: `${theme.spacing(0)} auto`,
      position: 'static',
      top: 'unset',
    },

    '.single-event-wrapper': {
      width: 'var(--tracker-width)',
      minWidth: 'var(--tracker-width)',
    },
  },
}));

export { MainLayoutWrapper, OddsButtonWrapper, BackButtonWrapper, TrackerHolderWrapper };
