import { Box, styled } from '@mui/material';

const SportsBookSidebarWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: theme.spacing(16.25),
  height: `calc(100dvh - ${ theme.spacing(6.375) })`,
  borderRadius: theme.spacing(0.5),
  overflow: 'hidden auto',
  paddingBottom: theme.spacing(1.5),
  position: 'sticky',
  top: theme.spacing(6.375),
  scrollbarWidth: 'none',
  '& .sportsbook-sidebar-wrap': {
    '& .sportsbook-sidenav-box': {
      '&:not(:last-child)': {
        marginBottom: theme.spacing(1.75),
      },
    },
    '& .sportsbook-nav-btn': {
      width: '100%',
      backgroundColor: theme.palette.solidColor.light,
      borderLeft: `2px solid ${ theme.palette.border.transparent }`,
      borderRadius: theme.spacing(0.5),
      textTransform: 'capitalize',
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'center',
      gap: theme.spacing(0.875),
      padding: theme.spacing(1.05, 1, 0.75, 1),
      margin: theme.spacing(0, 0, 0.25, 0),
      textDecoration: 'none',
      color: theme.palette.typographyText.textMain,
      '& .icon-box': {
        width: theme.spacing(1.5),
        height: theme.spacing(1.5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        '& svg': {
          width: theme.spacing(1.5),
          height: theme.spacing(1.5),
          fill: theme.palette.typographyText.textMain,
        },
      },
      '& .text': {
        fontFamily: 'Aeonik-Regular',
        fontSize: theme.spacing(0.875),
        lineHeight: theme.spacing(0.875),
      },
      '&:hover': {
        backgroundColor: theme.palette.solidColor.light,
        borderLeft: `2px solid ${ theme.palette.border.transparent }`,
      },
      '&.active, &.selected': {
        color: theme.palette.typographyText.text_08,
        backgroundColor: theme.palette.solidColor.solidColor_03,
        borderLeft: `2px solid ${ theme.palette.typographyText.text_08 }`,
        '& svg': {
          fill: theme.palette.typographyText.text_08,
        },
      },
    },
    '& .MuiAccordion-root': {
      backgroundColor: theme.palette.solidColor.light,
      backgroundImage: 'none',
      borderLeft: `2px solid ${ theme.palette.border.transparent }`,
      borderRadius: theme.spacing(0.5),
      boxShadow: theme.customShadows[ 0 ],
      margin: theme.spacing(0, 0, 0.25, 0),
      '&::before': {
        display: 'none',
      },
      '&.Mui-expanded': {
        backgroundColor: theme.palette.solidColor.solidColor_03,
        borderLeft: `2px solid ${ theme.palette.border.border_05 }`,
        margin: theme.spacing(0, 0, 0.25, 0),
      },
      '& .MuiAccordionSummary-root': {
        minHeight: 'unset',
        padding: theme.spacing(0.75, 1),
        '&.Mui-expanded': {
          minHeight: 'unset',
        },
        '& .MuiAccordionSummary-content': {
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.875),
          margin: theme.spacing(0),
          '& .icon-box': {
            width: theme.spacing(1.5),
            height: theme.spacing(1.5),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            '& svg': {
              width: theme.spacing(1.5),
              height: theme.spacing(1.5),
              fill: theme.palette.typographyText.textMain,
            },
          },
          '& .text': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.875),
            lineHeight: theme.spacing(0.875),
          },
          '&.Mui-expanded': {
            margin: theme.spacing(0),
          },
        },
      },
      '& .MuiAccordionDetails-root': {
        maxHeight: theme.spacing(21.5),
        overflowY: 'auto',
        padding: theme.spacing(0),
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    top: theme.spacing(6.875),
  },
}));

const MobileSportsBookSidebarWrapper = styled(Box)(({ theme }) => ({
  '& .mobile-sportsbook-sidebar-wrap': {
    borderBottom: `1px solid ${ theme.palette.button.dark }`,
    padding: theme.spacing(0, 1.75),
    margin: theme.spacing(0, -1.75),
    '& .mobile-sportsbook-sidenav-box': {
      '& .MuiTabs-root': {
        '& .MuiTabScrollButton-root': {
          backgroundColor: theme.palette.button.dark,
          borderRadius: theme.spacing(0.25),
          color: theme.palette.button.contrastTextActive,
          '&.MuiTabScrollButton-horizontal': {
            width: theme.spacing(1.25),
            height: theme.spacing(2.625),
            marginTop: 'auto',
            marginBottom: 'auto',
            '&:first-of-type': {
              marginRight: theme.spacing(0.5),
            },
            '&:last-of-type': {
              marginLeft: theme.spacing(0.5),
            },
          },
          '&.MuiTabScrollButton-vertical': {
            height: theme.spacing(1.25),
            '&:first-of-type': {
              marginTop: theme.spacing(0.5),
            },
            '&:last-of-type': {
              marginBottom: theme.spacing(0.5),
            },
          },
          '&.Mui-disabled': {
            display: 'none',
          },
        },
        '& .MuiTabs-flexContainer': {
          gap: theme.spacing(0.313),
        },
        '& .MuiTab-root': {
          minHeight: 'unset',
          backgroundColor: theme.palette.solidColor.transparent,
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(0.75),
          lineHeight: theme.spacing(1),
          letterSpacing: theme.spacing(0.063),
          textTransform: 'uppercase',
          padding: theme.spacing(1, 0.75),
          '& svg': {
            width: theme.spacing(1.25),
            height: theme.spacing(1.25),
            fill: theme.palette.typographyText.textLight,
            marginBottom: theme.spacing(0.375),
          },
          '&.Mui-selected': {
            backgroundColor: theme.palette.solidColor.transparent,
            color: theme.palette.typographyText.textActive,
            '& svg': {
              fill: theme.palette.typographyText.textActive,
            },
          },
        },
        '& .MuiTabs-indicator': {
          backgroundColor: theme.palette.typographyText.textActive,
        },
      },
      '& .MuiDivider-root': {
        borderColor: theme.palette.button.dark,
        margin: theme.spacing(1),
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .mobile-sportsbook-sidebar-wrap': {
      padding: theme.spacing(0, 1),
      margin: theme.spacing(0, -1),
    },
  },
}));

const SportsFilterListWrapper = styled(Box)(({ theme }) => ({
  '& .heading-text': {
    color: theme.palette.typographyText.textLight,
    fontSize: theme.spacing(0.625),
    fontWeight: '700',
    lineHeight: theme.spacing(0.813),
    letterSpacing: theme.spacing(0.063),
    textTransform: 'uppercase',
    margin: theme.spacing(0.625, 1.25, 0, 3.25),
  },
  '& .MuiList-root': {
    maxHeight: 'unset',
    overflow: 'hidden',
    padding: theme.spacing(0.625, 0),
    '& .MuiListItem-root': {
      padding: theme.spacing(0),
      '& .MuiListItemButton-root': {
        display: 'flex',
        alignItems: 'center',
        gap: theme.spacing(0.75),
        padding: theme.spacing(0.375, 1.25, 0.375, 3.25),
        '& .MuiListItemAvatar-root': {
          minWidth: 'unset',
          '& .MuiAvatar-root': {
            width: theme.spacing(1.25),
            height: theme.spacing(1.25),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            '& img': {
              width: '100%',
              maxWidth: '100%',
              height: 'auto',
            },
          },
        },
        '& .MuiListItemText-root': {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: theme.spacing(0.75),
          paddingRight: theme.spacing(2),
          margin: theme.spacing(0),
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.813),
            lineHeight: theme.spacing(0.938),
            '&.MuiListItemText-secondary': {
              color: theme.palette.typographyText.textLight,
            },
          },
        },
      },
      '& .MuiListItemSecondaryAction-root': {
        right: theme.spacing(0.5),
        '& .MuiFormControlLabel-root': {
          marginRight: theme.spacing(0),
          '& .MuiCheckbox-root': {
            '& .svg': {
              width: theme.spacing(1.125),
              height: theme.spacing(1.125),
            },
          },
        },
      },
    },
  },
}));

export { SportsBookSidebarWrapper, MobileSportsBookSidebarWrapper, SportsFilterListWrapper };
