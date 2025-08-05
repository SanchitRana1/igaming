import { Box, styled } from '@mui/material';

const HeaderWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: '100%',
  height: theme.layoutComponent.headerHeight,
  backgroundColor: theme.palette.oxfordBlue.main,
  boxShadow: `0 1px ${theme.palette.policeBlue.main}`,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  zIndex: 50,
  paddingLeft: theme.layoutComponent.sideNavBarWidth,
  position: 'fixed',
  top: theme.spacing(0),
  left: theme.spacing(0),
  transition: '200ms all ease-in-out',

  '&.sidenavbar-open': {
    paddingLeft: theme.layoutComponent.sideNavBarWidthExpand,
  },

  '&.bet-slip-open': {
    paddingRight: theme.layoutComponent.betSlipWidth,
  },

  '.header-wrap': {
    width: '100%',
    maxWidth: theme.spacing(105),
    height: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(0.5, 2),
    margin: `${theme.spacing(0)} auto`,

    '.brand-logo-box': {
      width: '100%',
      maxWidth: theme.spacing(7.125),
      minWidth: theme.spacing(3.875),
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',

      img: {
        width: '100%',
        maxWidth: '100%',
        height: 'auto',
      },
    },

    '.auth-btn-box': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(0.5),
    },

    '.header-profile-wrap': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(0.125),

      '.profile-dropdown-box': {
        marginLeft: theme.spacing(0.625),

        '.icon-base-btn': {
          padding: `${theme.spacing(0)} !important`,

          '.MuiAvatar-root': {
            '.MuiAvatar-img': {
              width: '100% !important',
              height: '100% !important',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },
        },

        '.profile-dropdown-progress-box': {
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',

          '.circle-progress-wrap': {
            width: '100% !important',
            height: '100% !important',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',

            '.circle-progress-box': {
              width: '100% !important',
              height: '100% !important',

              '&.progress-animate': {
                animation: 'shrinkGrow 1.25s ease-in-out infinite',

                '@keyframes shrinkGrow': {
                  '0%': {
                    transform: 'scale(1.1)',
                  },

                  '50%': {
                    transform: 'scale(0.9)',
                  },

                  '100%': {
                    transform: 'scale(1.1)',
                  },
                },
              },

              '.MuiCircularProgress-root': {
                width: '100% !important',
                height: '100% !important',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',

                '.MuiCircularProgress-svg': {
                  width: '100% !important',
                  height: '100% !important',
                  color: `${theme.palette.caribbeanGreen.main} !important`,

                  '.MuiCircularProgress-circle': {
                    strokeWidth: '4px',
                    color: 'inherit',
                  },
                },
              },
            },
          },

          '.MuiAvatar-root': {
            width: 'calc(100% - 8px)',
            height: 'calc(100% - 8px)',
          },
        },
      },
    },

    '.header-wallet-wrap': {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      gap: theme.spacing(0.5),

      '.wallet-dropdown-box': {
        '.base-btn': {
          paddingLeft: `${theme.spacing(0.625)} !important`,
          // paddingRight: `${theme.spacing(0)} !important`, // changed for wallet icon
          paddingRight: `${theme.spacing(0.625)} !important`,

          '.wallet-amount': {
            fontSize: theme.spacing(0.875),
            fontWeight: 600,
            lineHeight: 1.2,
            display: 'block',
          },

          '.MuiButton-icon': {
            img: {
              width: `${theme.spacing(1)} !important`,
              height: `${theme.spacing(1)} !important`,
            },
          },
          // changed for wallet icon
          // '.icon-box': {
          //   minHeight: theme.spacing(2.5),
          //   backgroundColor: theme.palette.secondary.main,
          //   display: 'flex',
          //   justifyContent: 'center',
          //   alignItems: 'center',
          //   padding: theme.spacing(0, 0.625),
          //   margin: theme.spacing(-0.625, 0, -0.625, 0.625),

          'svg, img': {
            width: theme.spacing(1),
            height: theme.spacing(1),
            transition: '200ms all ease-in-out',
          },

          svg: {
            fill: `${theme.palette.oxfordBlue.main} !important`,
          },
        },
      },
      '.icon-box': {
        minHeight: theme.spacing(2.5),
        backgroundColor: theme.palette.secondary.main,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: theme.spacing(0, 0.625),
        // margin: theme.spacing(-0.625, 0, -0.625, 0.625),
      },
      // 'svg, img': {
      //   width: theme.spacing(1),
      //   height: theme.spacing(1),
      //   transition: '200ms all ease-in-out',
      // },
      svg: {
        fill: `${theme.palette.oxfordBlue.main} !important`,
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    height: theme.layoutComponent.headerHeightSmall,
    paddingLeft: theme.layoutComponent.sideNavBarWidth,

    '.header-wrap': {
      padding: theme.spacing(0.5, 0.875),
    },

    '&.sidenavbar-open': {
      paddingLeft: theme.layoutComponent.sideNavBarWidth,
    },

    '&.bet-slip-open': {
      paddingRight: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('md')]: {
    paddingLeft: theme.spacing(0),

    '.header-wrap': {
      gap: theme.spacing(0.5),

      '.brand-logo-box': {
        maxWidth: theme.spacing(6),
      },

      '.header-profile-wrap': {
        gap: theme.spacing(0.25),

        '.profile-dropdown-box': {
          marginLeft: theme.spacing(0),
        },
      },

      '.header-wallet-wrap': {
        '.wallet-dropdown-box': {
          display: 'flex',
          alignItems: 'center',
          '.base-btn': {
            paddingLeft: `${theme.spacing(0.5)} !important`,

            // '.icon-box': {
            //   minHeight: theme.spacing(2),
            //   padding: theme.spacing(0, 0.5),
            //   margin: theme.spacing(-0.5, 0, -0.5, 0.5),

            'svg, img': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
            },
          },
        },
        // changed for wallet icon
        '.icon-box': {
          minHeight: theme.spacing(2),
          padding: theme.spacing(0, 0.5),
          // margin: theme.spacing(-0.5, 0, -0.5, 0.5),
        },
      },
    },

    '&.sidenavbar-open': {
      paddingLeft: theme.spacing(0),
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.header-wrap': {
      '.brand-logo-box': {
        maxWidth: theme.spacing(5),
      },
    },
  },

  [theme.breakpoints.down('xs')]: {
    '.header-wrap': {
      '.brand-logo-box': {
        maxWidth: theme.spacing(4),
      },

      '.header-wallet-wrap': {
        '.wallet-dropdown-box': {
          '.base-btn': {
            paddingRight: `${theme.spacing(0.625)} !important`, // changed for wallet icon
            '.wallet-amount': {
              '&.text-ellipsis': {
                width: theme.spacing(3.5),
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
              },
            },
          },
        },
      },
    },
  },
}));

export default HeaderWrapper;
