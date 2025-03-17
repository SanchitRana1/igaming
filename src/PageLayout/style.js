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

  [theme.breakpoints.down('lg')]: {
    '.page-wrapper': {
      paddingLeft: theme.spacing(0),

      '&.sidenavbar-open': {
        paddingLeft: theme.spacing(0),
      },
    },
  },
}));

export default PageLayoutWrapper;
