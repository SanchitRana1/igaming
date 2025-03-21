import { Box, styled } from '@mui/material';

const LeftSidebarWrapper = styled(Box)(({ theme }) => ({
  '& .side-navbar-wrap': {
    width: theme.spacing(4.625),
    height: '100%',
    minHeight: `calc(100dvh - ${ theme.spacing(4.75) })`,
    paddingTop: theme.spacing(5.563),
    paddingBottom: theme.spacing(6),
    position: 'fixed',
    top: theme.spacing(4.75),
    left: theme.spacing(0),
    transition: '100ms all ease-in-out',
    
    '& .toggle-btn-box': {
      zIndex: '1',
      padding: theme.spacing(0, 1),
      position: 'absolute',
      top: theme.spacing(1.875),
      right: theme.spacing(0),
      transform: 'scale(1)',
      transition: '100ms all ease-in-out',
      '& .toggle-btn': {
        width: theme.spacing(2.625),
        minWidth: theme.spacing(2.625),
        height: theme.spacing(2.625),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transition: '300ms all ease-in-out',
        '& svg': {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
          fill: theme.palette.typographyText.textMain,
          transition: '300ms all ease-in-out',
        },
        '&:hover': {
          transition: '300ms all ease-in-out',
          '& svg': {
            fill: theme.palette.typographyText.textActive,
            transition: '300ms all ease-in-out',
          },
        },
        '& .MuiTouchRipple-root': {
          display: 'none',
        },
      },
    },
    '& .text': {
      width: theme.spacing(0),
      opacity: '0',
      transition: '100ms all ease-in-out',
    },
    '& .MuiDivider-root': {
      width: `calc(100% - ${ theme.spacing(2) })`,
      borderColor: theme.palette.border.border_01,
      margin: `${ theme.spacing(0.5) } auto`,
      position: 'absolute',
      top: theme.spacing(4.5),
      left: '50%',
      transform: 'translateX(-50%)',
      transition: '150ms all ease-in-out',
    },
    '&.side-navbar-expand': {
      width: theme.spacing(13.75),
      paddingTop: theme.spacing(1.875),
      transition: '100ms all ease-in-out',
      '& .toggle-btn-box': {
        padding: theme.spacing(0),
        right: theme.spacing(-0.313),
        transform: 'scale(-0.75)',
        transition: '100ms all ease-in-out',
        '& .toggle-btn': {
          '& svg': {
            fill: theme.palette.typographyText.textLight,
          },
          '&:hover': {
            '& svg': {
              fill: theme.palette.typographyText.textActive,
            },
          },
        },
      },
      '& .MuiDivider-root': {
        left: '-100%',
        transform: 'translateX(auto)',
        transition: '50ms all ease-in-out',
      },
      '& .text': {
        width: '100%',
        opacity: '1',
        transition: '100ms all ease-in-out',
      },
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    '& .side-navbar-wrap': {
      minHeight: `calc(100dvh - ${ theme.spacing(5.875) })`,
      top: theme.spacing(5.875),
    },
  },
}));

const SidebarListWrapper = styled(Box)(({ theme }) => ({
  height: '100%',
  '& .side-navbar-box': {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(1.25),
    overflow: 'hidden auto',
    margin: theme.spacing(0),
    scrollbarWidth: 'none',
    '&::-webkit-scrollbar': {
      width: theme.spacing(0),
      height: theme.spacing(0),
    },
  },
  '& .MuiAccordion-root': {
    backgroundColor: theme.palette.solidColor.transparent,
    backgroundImage: 'none',
    boxShadow: theme.customShadows[ 0 ],
    borderRadius: theme.spacing(0),
    '&::before': {
      display: 'none',
    },
    '&.Mui-expanded': {
      margin: theme.spacing(0),
    },
    '& .MuiAccordionSummary-root': {
      minHeight: 'unset',
      display: 'block',
      padding: theme.spacing(0, 1),
      '&.Mui-expanded': {
        minHeight: 'unset',
      },
      '& .MuiAccordionSummary-content': {
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        margin: theme.spacing(0),
        '&.Mui-expanded': {
          margin: theme.spacing(0),
        },
        '& .sub-item-link': {
          textDecoration: 'none',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          margin: theme.spacing(0),
        },
      },
    },
    '& .MuiAccordionDetails-root': {
      padding: theme.spacing(0),
      '& .sub-item-link': {
        textDecoration: 'none',
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        '& .icon-box': {
          '& svg': {
            width: theme.spacing(1.25),
            height: theme.spacing(1.25),
            fill: theme.palette.typographyText.textLight,
            visibility: 'visible',
          },
        },
        '& .text': {
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(1),
          fontWeight: '700',
          lineHeight: theme.spacing(1.2),
        },
      },
    },
  },
  '& .icon-box': {
    width: theme.spacing(2.625),
    minWidth: theme.spacing(2.625),
    height: theme.spacing(2.625),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    transition: '100ms all ease-in-out',
    '& svg': {
      width: theme.spacing(1.25),
      height: theme.spacing(1.25),
      fill: theme.palette.typographyText.textMain,
      transition: '100ms all ease-in-out',
    },
  },
  '& .text': {
    width: '100%',
    color: theme.palette.typographyText.textMain,
    fontSize: theme.spacing(0.75),
    fontWeight: '700',
    lineHeight: theme.spacing(0.9),
    letterSpacing: theme.spacing(0.031),
    textDecoration: 'none',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    display: 'block',
    overflow: 'hidden',
    opacity: '1',
    transition: '100ms all ease-in-out',
  },
}));

export { SidebarListWrapper, LeftSidebarWrapper };
