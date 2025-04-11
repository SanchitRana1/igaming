import { Box, styled } from '@mui/material';

const SportsBookSidebarWrapper = styled(Box)({
  width: '100%',
  maxWidth: '130px', // 16.25 * 8 = 130px
  height: 'calc(100dvh - 51px)',
  borderRadius: '4px',
  overflow: 'hidden auto',
  paddingBottom: '12px',
  position: 'sticky',
  top: '51px',
  scrollbarWidth: 'none',

  '& .sportsbook-sidebar-wrap': {
    '& .sportsbook-sidenav-box:not(:last-child)': {
      marginBottom: '14px',
    },

    '& .sportsbook-nav-btn': {
      width: '100%',
      backgroundColor: '#F5F5F5',
      borderLeft: '2px solid transparent',
      borderRadius: '4px',
      textTransform: 'capitalize',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: '7px',
      padding: '8px 8px 6px 8px',
      marginBottom: '2px',
      textDecoration: 'none',
      color: '#1C1C1C',

      '& .icon-box': {
        width: '12px',
        height: '12px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',

        '& svg': {
          width: '12px',
          height: '12px',
          fill: '#1C1C1C',
        },
      },

      '& .text': {
        fontFamily: 'Aeonik-Regular',
        fontSize: '7px',
        lineHeight: '7px',
      },

      '&:hover': {
        backgroundColor: '#F5F5F5',
        borderLeft: '2px solid transparent',
      },

      '&.active, &.selected': {
        color: '#111',
        backgroundColor: '#EAEAEA',
        borderLeft: '2px solid #111',

        '& svg': {
          fill: '#111',
        },
      },
    },

    '& .MuiAccordion-root': {
      backgroundColor: '#F5F5F5',
      borderLeft: '2px solid transparent',
      borderRadius: '4px',
      boxShadow: 'none',
      marginBottom: '2px',

      '&::before': {
        display: 'none',
      },

      '&.Mui-expanded': {
        backgroundColor: '#EAEAEA',
        borderLeft: '2px solid #D0D0D0',
      },

      '& .MuiAccordionSummary-root': {
        minHeight: 'unset',
        padding: '6px 8px',

        '&.Mui-expanded': {
          minHeight: 'unset',
        },

        '& .MuiAccordionSummary-content': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: '7px',
          margin: '0',

          '& .icon-box': {
            width: '12px',
            height: '12px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            '& svg': {
              width: '12px',
              height: '12px',
              fill: '#1C1C1C',
            },
          },

          '& .text': {
            fontFamily: 'Aeonik-Regular',
            color: '#1C1C1C',
            fontSize: '7px',
            lineHeight: '7px',
          },

          '&.Mui-expanded': {
            margin: '0',
          },
        },
      },

      '& .MuiAccordionDetails-root': {
        maxHeight: '172px',
        overflowY: 'auto',
        padding: '0',
      },
    },
  },

  '@media (max-width: 1400px)': {
    top: '55px',
  },
});

const MobileSportsBookSidebarWrapper = styled(Box)({
  '& .mobile-sportsbook-sidebar-wrap': {
    borderBottom: '1px solid #2C2C2C',
    padding: '0 14px',
    margin: '0 -14px',

    '& .mobile-sportsbook-sidenav-box': {
      '& .MuiTabs-root': {
        '& .MuiTabScrollButton-root': {
          backgroundColor: '#2C2C2C',
          borderRadius: '2px',
          color: '#FFFFFF',

          '&.MuiTabScrollButton-horizontal': {
            width: '10px',
            height: '21px',
            margin: 'auto 0',
            '&:first-of-type': { marginRight: '4px' },
            '&:last-of-type': { marginLeft: '4px' },
          },

          '&.MuiTabScrollButton-vertical': {
            height: '10px',
            '&:first-of-type': { marginTop: '4px' },
            '&:last-of-type': { marginBottom: '4px' },
          },

          '&.Mui-disabled': {
            display: 'none',
          },
        },

        '& .MuiTabs-flexContainer': {
          gap: '2.5px',
        },

        '& .MuiTab-root': {
          minHeight: 'unset',
          backgroundColor: 'transparent',
          fontFamily: 'Aeonik-Bold',
          color: '#888',
          fontSize: '6px',
          lineHeight: '8px',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          padding: '8px 6px',

          '& svg': {
            width: '10px',
            height: '10px',
            fill: '#888',
            marginBottom: '3px',
          },

          '&.Mui-selected': {
            backgroundColor: 'transparent',
            color: '#FFF',

            '& svg': {
              fill: '#FFF',
            },
          },
        },

        '& .MuiTabs-indicator': {
          backgroundColor: '#FFF',
        },
      },

      '& .MuiDivider-root': {
        borderColor: '#2C2C2C',
        margin: '8px',
      },
    },
  },

  '@media (max-width: 600px)': {
    '& .mobile-sportsbook-sidebar-wrap': {
      padding: '0 8px',
      margin: '0 -8px',
    },
  },
});

const SportsFilterListWrapper = styled(Box)({
  '& .heading-text': {
    color: '#888',
    fontSize: '5px',
    fontWeight: '700',
    lineHeight: '6.5px',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    margin: '5px 10px 0 26px',
  },

  '& .MuiList-root': {
    overflow: 'hidden',
    padding: '5px 0',

    '& .MuiListItem-root': {
      padding: '0',

      '& .MuiListItemButton-root': {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '3px 10px 3px 26px',

        '& .MuiListItemAvatar-root': {
          minWidth: 'unset',

          '& .MuiAvatar-root': {
            width: '10px',
            height: '10px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',

            '& img': {
              width: '100%',
              height: 'auto',
            },
          },
        },

        '& .MuiListItemText-root': {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '6px',
          paddingRight: '16px',
          margin: '0',

          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: '#1C1C1C',
            fontSize: '6.5px',
            lineHeight: '7.5px',

            '&.MuiListItemText-secondary': {
              color: '#888',
            },
          },
        },
      },

      '& .MuiListItemSecondaryAction-root': {
        right: '4px',

        '& .MuiFormControlLabel-root': {
          marginRight: '0',

          '& .MuiCheckbox-root .svg': {
            width: '9px',
            height: '9px',
          },
        },
      },
    },
  },
});

export { SportsBookSidebarWrapper, MobileSportsBookSidebarWrapper, SportsFilterListWrapper };
