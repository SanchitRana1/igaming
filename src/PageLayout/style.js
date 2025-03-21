import { Box, styled } from '@mui/material';

const PageLayoutWrapper = styled(Box)(({ theme }) => ({
  '.page-wrapper': {
    width: '100%',
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    paddingTop: `calc(${theme.layoutComponent.headerHeight} + ${theme.spacing(1.25)})`,
    paddingLeft: theme.layoutComponent.sideNavBarWidth,
    transition: '200ms all ease-in-out',

    '&.sidenavbar-open': {
      paddingLeft: theme.layoutComponent.sideNavBarWidthExpand,
    },

    '.page-wrapper-inner': {
      width: '100%',
      flexGrow: 1,
      padding: theme.spacing(0, 2),
      margin: `${theme.spacing(0)} auto ${theme.spacing(4)}`,
    },

    '.page-container': {
      width: '100%',
      maxWidth: theme.spacing(101),
      margin: `${theme.spacing(0)} auto`,
    },

    '.page-heading-wrapper': {
      width: `calc(100% + ${theme.spacing(4)})`,
      padding: theme.spacing(0, 2),
      marginTop: theme.spacing(-1.25),
      marginLeft: theme.spacing(-2),
    },
  },

  [theme.breakpoints.down('xl')]: {
    '.page-wrapper': {
      paddingLeft: theme.spacing(0),

      '&.sidenavbar-open': {
        paddingLeft: theme.spacing(0),
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '.page-wrapper': {
      paddingTop: `calc(${theme.layoutComponent.headerHeightSmall} + ${theme.spacing(1.25)})`,

      '.page-wrapper-inner': {
        padding: theme.spacing(0, 1.5),
        margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,
      },

      '.page-heading-wrapper': {
        width: `calc(100% + ${theme.spacing(3)})`,
        padding: theme.spacing(0, 1.5),
        marginLeft: theme.spacing(-1.5),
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

      '.page-heading-wrapper': {
        width: `calc(100% + ${theme.spacing(2)})`,
        padding: theme.spacing(0, 1),
        marginLeft: theme.spacing(-1),
      },
    },
  },
  
  [theme.breakpoints.down('xs')]: {
    '.page-wrapper': {
      '.page-wrapper-inner': {
        padding: theme.spacing(0, 1),
        margin: `${theme.spacing(0)} auto ${theme.spacing(1)}`,
      },
    },
  },
}));

export default PageLayoutWrapper;
