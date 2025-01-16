import { Drawer, styled } from '@mui/material';

const DrawerWrapper = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: '100%',
    maxWidth: theme.spacing(20.938),
    backgroundColor: theme.palette.solidColor.dark,
    backgroundImage: 'none',
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    '& .drawer-wrap': {
      overflow: 'hidden',
    },
  },
  '& .close-btn-box': {
    height: theme.spacing(3),
    minHeight: theme.spacing(3),
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    '& .mobile-toggle-btn': {
      padding: theme.spacing(0.5),
      transition: '300ms all',
      '& svg': {
        width: theme.spacing(1.25),
        height: theme.spacing(1.25),
        fill: theme.palette.button.contrastTextMain,
        transition: '300ms all',
      },
      '&:hover': {
        '& svg': {
          fill: theme.palette.button.contrastTextActive,
        },
      },
      '&:active': {
        transform: 'scale(0.95)',
      },
    },
  },
  '& .header-auth-btn-box': {
    width: `calc(100% - ${ theme.spacing(7.25) })`,
    height: theme.spacing(3),
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'absolute',
    top: theme.spacing(0),
    right: theme.spacing(5.25),
    '& .btn-grp': {
      '& .MuiButtonBase-root': {
        minHeight: theme.spacing(2),
        padding: theme.spacing(0.438, 1.25),
        '& .MuiTypography-root': {
          fontSize: theme.spacing(0.75),
          textTransform: 'uppercase',
        },
        '&:last-child': {
          padding: theme.spacing(0.688, 1.25),
          marginLeft: theme.spacing(-0.25),
        },
      },
    },
  },
  '& .user-nav-header-wrap': {
    '& .btn-box': {
      width: `calc(100% - ${ theme.spacing(7.25) })`,
      height: theme.spacing(3),
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      top: theme.spacing(0),
      right: theme.spacing(5.25),
      '& .btn-grp': {
        '& .MuiButtonBase-root': {
          minHeight: theme.spacing(2),
          padding: theme.spacing(0.438, 1.25),
          '& .MuiTypography-root': {
            fontSize: theme.spacing(0.75),
            textTransform: 'uppercase',
          },
          '&:last-child': {
            padding: theme.spacing(0.688, 1.25),
            marginLeft: theme.spacing(-0.25),
          },
        },
      },
      '& .star-btn': {
        display: 'none',
      },
    },
    '& .btn-grp': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      '& .MuiButtonBase-root': {
        textTransform: 'uppercase',
        padding: theme.spacing(0.625, 1.5),
        '&:last-child': {
          padding: theme.spacing(0.875, 1.5),
          marginLeft: theme.spacing(-0.25),
        },
      },
    },
    '& .profile-menu-dropdown-box': {
      marginTop: theme.spacing(0.75),
      '& .profile-menu-btn': {
        height: theme.spacing(4),
        marginRight: theme.spacing(-2.5),
        padding: theme.spacing(0.75, 1.5),
        '& .MuiButton-startIcon': {
          '& .MuiAvatar-root': {
            width: theme.spacing(2),
            height: theme.spacing(2),
          },
        },
      },
    },
  },
  '& .search-field-box': {
    width: '100% !important',
    maxWidth: 'unset !important',
    marginTop: theme.spacing(1),
  },
  '& .side-navbar-box': {
    paddingBottom: theme.spacing(11.25),
    margin: `${ theme.spacing(1.5, -1, 0) } !important`,
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .MuiDrawer-paper': {
      paddingLeft: theme.spacing(1),
      paddingRight: theme.spacing(1),
    },
  },
}));

export default DrawerWrapper;
