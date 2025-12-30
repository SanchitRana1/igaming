import { Box, styled } from '@mui/material';

const PageLayoutWrapper = styled(Box)(({ theme }) => ({
  '--page-wrapper-inner-padding': theme.spacing(0, 2),

  '.page-wrapper': {
    width: '100%',
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    paddingTop: `calc(${theme.layoutComponent.headerHeight} + ${theme.spacing(1.25)})`,
    paddingLeft: theme.layoutComponent.sideNavBarWidth,
    transition: '500ms all ease-in-out',

    '.page-wrapper-inner': {
      width: '100%',
      flexGrow: 1,
      padding: 'var(--page-wrapper-inner-padding)',
      margin: `${theme.spacing(0)} auto ${theme.spacing(4)}`,
    },

    '.page-container': {
      width: '100%',
      maxWidth: theme.spacing(101),
      margin: `${theme.spacing(0)} auto`,
    },

    '.page-heading-wrapper': {
      marginTop: theme.spacing(-1.25),

      '.page-heading-section': {
        paddingLeft: theme.layoutComponent.sideNavBarWidth,
        position: 'absolute',
        left: 0,

        '.page-heading-wrap': {
          padding: 'var(--page-wrapper-inner-padding)',
        },
      },
    },

    '&.sidenavbar-open': {
      paddingLeft: theme.layoutComponent.sideNavBarWidthExpand,
      // transition: '500ms all ease-in-out',

      '.page-heading-wrapper': {
        '.page-heading-section': {
          paddingLeft: theme.layoutComponent.sideNavBarWidthExpand,
        },
      },
    },

    '&.bet-slip-open, &.chatbox-open': {
      paddingRight: theme.layoutComponent.betSlipWidth,
      transition: '500ms all ease-in-out',
    },
  },

  '.popular-filter-box': {
    '.base-btn': {
      padding: `${theme.spacing(0.5, 0.75)} !important`,
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.page-wrapper': {
      paddingLeft: theme.spacing(0),

      '.page-heading-wrapper': {
        '.page-heading-section': {
          paddingLeft: theme.spacing(0),
        },
      },

      '&.sidenavbar-open': {
        paddingLeft: theme.spacing(0),

        '.page-heading-wrapper': {
          '.page-heading-section': {
            paddingLeft: theme.spacing(0),
          },
        },
      },

      '&.bet-slip-open, &.chatbox-open': {
        paddingRight: theme.spacing(0),
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '--page-wrapper-inner-padding': theme.spacing(0, 1.5),

    '.page-wrapper': {
      paddingTop: `calc(${theme.layoutComponent.headerHeightSmall} + ${theme.spacing(1.25)})`,

      '.page-wrapper-inner': {
        padding: theme.spacing(0, 1.5),
        margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,
      },

      '.page-heading-wrapper': {
        '.page-heading-section': {
          '.page-heading-wrap': {
            padding: theme.spacing(0, 1.5),
          },
        },
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    paddingBottom: theme.layoutComponent.mobileNavbarHeight,

    '.page-wrapper': {
      '.page-wrapper-inner': {
        padding: theme.spacing(0, 1),
        margin: `${theme.spacing(0)} auto ${theme.spacing(1.5)}`,
      },

      '.page-without-padding': {
        padding: 0,
      },

      '.page-heading-wrapper': {
        '.page-heading-section': {
          '.page-heading-wrap': {
            padding: theme.spacing(0, 1),
          },
        },
      },

      '&:has(.game-container)': {
        paddingTop: theme.layoutComponent.headerHeightSmall,
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.page-wrapper': {
      '.page-wrapper-inner': {
        padding: theme.spacing(0, 1),
        margin: `${theme.spacing(0)} auto ${theme.spacing(1)}`,
      },

      '.page-without-padding': {
        padding: 0,
      },

      '.page-heading-wrapper': {
        '.page-heading-section': {
          '.page-heading-wrap': {
            padding: theme.spacing(0, 1),
          },
        },
      },
    },
  },
}));

export default PageLayoutWrapper;
