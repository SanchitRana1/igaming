import { Box, styled } from '@mui/material';

const TabsWrapper = styled(Box)(({ theme }) => ({
  '.tabs-box': {
    '.MuiTabs-root': {
      width: '100%',
      maxWidth: '100%',
      minHeight: theme.spacing(3),
      backgroundColor: theme.palette.oxfordBlue.main,
      borderRadius: theme.spacing(1.5),
      padding: theme.spacing(0.25),

      '.MuiButtonBase-root.MuiTab-root': {
        '--tab-btn-color': theme.palette.white.main,
        minHeight: theme.spacing(2.5),
        borderRadius: theme.spacing(1.25),
        color: 'var(--tab-btn-color)',
        fontSize: theme.spacing(0.875),
        fontWeight: 600,
        lineHeight: 1,
        textTransform: 'capitalize',
        gap: theme.spacing(0.625),
        padding: theme.spacing(0.5, 0.875),
        transition: '200ms all ease-in-out',

        '.icon-box': {
          width: theme.spacing(1),
          height: theme.spacing(1),
          position: 'relative',

          svg: {
            width: 'inherit',
            height: 'inherit',
            fill: 'var(--tab-btn-color)',
            margin: theme.spacing(0),
            transition: '200ms all ease-in-out',
          },

          img: {
            width: 'inherit',
            height: 'inherit',
            objectFit: 'contain',
            objectPosition: 'center',
            margin: theme.spacing(0),
            transition: '200ms all ease-in-out',
          },
        },

        '.label-text': {
          color: 'var(--tab-btn-color)',
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1,
          textTransform: 'capitalize',
          display: 'block',
        },

        '.count-chip': {
          width: 'fit-content',
          minWidth: theme.spacing(1),
          minHeight: theme.spacing(1),
          backgroundColor: theme.palette.warning.dark,
          border: `1px solid ${theme.palette.warning.dark}`,
          borderRadius: theme.spacing(1.5),
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.75),
          fontWeight: 600,
          lineHeight: 1,
          textAlign: 'center',
          whiteSpace: 'nowrap',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: theme.spacing(0.125, 0.25),
          position: 'absolute',
          top: theme.spacing(-0.75),
          right: theme.spacing(-0.75),
        },

        '.MuiTab-iconWrapper': {
          margin: `${theme.spacing(0)} !important`,
        },

        '@media (hover: hover)': {
          '&:hover:not([aria-current="page"], [aria-selected=true])': {
            backgroundColor: theme.palette.primary.main,
          },
        },
      },

      '.MuiTabs-flexContainer': {
        gap: theme.spacing(0.5),
      },

      '.MuiTabs-scroller': {
        borderRadius: theme.spacing(1.25),
        zIndex: 0,

        '.MuiTabs-indicator': {
          width: '100%',
          height: '100%',
          // background: `conic-gradient(from 180deg, ${theme.palette.frenchSkyBlue.main}, ${theme.palette.liberty.main})`,
          background: `conic-gradient(from 180deg, ${theme.palette.indigo.main})`,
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

    '.custom-tab-panel': {
      width: '100%',
    },

    '.tabs-nav-box': {
      width: '100%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(1),
      marginBottom: theme.spacing(1.25),
    },
  },

  '&.account-tabs-wrapper, &.responsible-gambling-tabs-wrapper': {
    '.tabs-box': {
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      gap: theme.spacing(1.5),
      position: 'relative',

      '.MuiTabs-root': {
        width: '100%',
        minHeight: 'unset',
        maxHeight: 'unset',
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.75),
        padding: theme.spacing(0),

        '.MuiButtonBase-root.MuiTab-root': {
          borderRadius: theme.spacing(0),
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 500,
          lineHeight: 1,
          textTransform: 'capitalize',
          textAlign: 'left',
          justifyContent: 'flex-start',
          padding: theme.spacing(0.5, 1.25),

          '@media (hover: hover)': {
            '&:hover:not([aria-current=page], [aria-selected=true])': {
              backgroundColor: theme.palette.primary.main,
            },
          },
        },

        '.MuiTabs-flexContainer': {
          gap: theme.spacing(0),
        },

        '.MuiTabs-scroller': {
          borderRadius: theme.spacing(0),

          '.MuiTabs-indicator': {
            borderRadius: theme.spacing(0),
            // background: 'none',
            // backgroundColor: theme.palette.tertiary.main,
            // borderRadius: theme.spacing(0),
            // zIndex: -1,
          },

          // '&.MuiTabs-scrollableX': {
          //   '.MuiTabs-indicator': {
          //     height: '100%',
          //     borderBottom: `3px solid ${theme.palette.primary.main}`,
          //   },
          // },

          // '&.MuiTabs-scrollableY': {
          //   '.MuiTabs-indicator': {
          //     width: '100%',
          //     borderLeft: `3px solid ${theme.palette.primary.main}`,
          //   },
          // },
        },

        '.MuiTabScrollButton-root': {
          '&.Mui-disabled': {
            display: 'inline-flex',
          },

          '&.MuiTabScrollButton-horizontal': {
            width: theme.spacing(1.25),
          },

          '&.MuiTabScrollButton-vertical': {
            height: theme.spacing(1.25),
          },
        },
      },

      '.tabs-nav-box': {
        maxWidth: `${theme.spacing(13.125)}`,
        marginBottom: theme.spacing(0),
        position: 'sticky',
        top: `calc(${theme.layoutComponent.headerHeight} + ${theme.spacing(1.25)})`,
      },
    },
  },

  '&.transactions-modal-tabs-wrapper': {
    '.tabs-box': {
      '.MuiTabs-root': {
        backgroundColor: theme.palette.cetaceanBlue.main,
        borderRadius: theme.spacing(0.5),

        '.MuiButtonBase-root.MuiTab-root, .MuiTabs-scroller .MuiTabs-indicator': {
          borderRadius: theme.spacing(0.25),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    '&.account-tabs-wrapper, &.responsible-gambling-tabs-wrapper': {
      '.tabs-box': {
        gap: theme.spacing(1),
      },
    },
  },

  [theme.breakpoints.down('md')]: {
    '.tabs-box': {
      '.MuiTabs-root': {
        minHeight: theme.spacing(2.5),
        borderRadius: theme.spacing(1.5),

        '.MuiButtonBase-root.MuiTab-root': {
          minHeight: theme.spacing(2.5),
          padding: theme.spacing(0.25, 0.875),
        },
      },
    },

    '&.account-tabs-wrapper, &.responsible-gambling-tabs-wrapper': {
      '.tabs-box': {
        flexDirection: 'column',

        '.tabs-nav-box': {
          maxWidth: 'unset',
          position: 'static',
          top: 'unset',
        },
      },
    },
  },
}));

export default TabsWrapper;
