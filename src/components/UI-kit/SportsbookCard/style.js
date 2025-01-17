import { Box, styled } from '@mui/material';

const SportsbookCardWrapper = styled(Box)(({ theme }) => ({
  margin: theme.spacing(0),
  '& .MuiCard-root': {
    background: theme.palette.gradientColor.sportsbookCard,
    border: `1px solid ${ theme.palette.border.light }`,
    borderRadius: theme.spacing(0.5),
    boxShadow: theme.customShadows[ 0 ],
    transition: '300ms all',
    '& .MuiSkeleton-root': {
      width: '100%',
      height: '100%',
      display: 'block',
      position: 'relative',
      '&::before': {
        content: '""',
        display: 'block',
        paddingTop: '54.4%',
      },
    },
    '& .MuiCardHeader-root': {
      padding: theme.spacing(0.75, 4.5, 0.2, 4.5),
      position: 'relative',

      '& .live-text': {
        color: '#E82C2C',
        display: 'block',
      },
      '& .live-status': {
        color: theme.palette.warning.dark,
        fontSize: theme.spacing(0.6),
      },
      '& .country-name': {
        display: 'block',
        fontSize: theme.spacing(0.6),
      },
      '& .MuiCardHeader-content': {
        width: '100%',
        flex: 'none',
        '& .MuiCardHeader-title': {
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(0.75),
          fontWeight: '700',
          lineHeight: theme.spacing(1),
          letterSpacing: theme.spacing(0.063),
          textTransform: 'uppercase',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          overflow: 'hidden',
        },
      },
      '& .MuiCardHeader-action': {
        '& .MuiIconButton-root': {
          padding: theme.spacing(0.5),
          position: 'absolute',
          top: theme.spacing(0.25),
          left: theme.spacing(0.75),
          transition: '300ms all',
          '& svg': {
            width: theme.spacing(0.875),
            height: theme.spacing(0.875),
            fill: theme.palette.typographyText.textLight,
            transition: '300ms all',
          },
          '&:hover': {
            '& svg': {
              fill: theme.palette.typographyText.textActive,
            },
          },
          '&:active': {
            transform: 'scale(0.95)',
          },
        },
        '& .fav-icon': {
          left: theme.spacing(1),
        },
        '& .MuiButton-root': {
          minWidth: 'unset',
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(1),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'normal',
          gap: theme.spacing(0.5),
          padding: theme.spacing(0.5),
          position: 'absolute',
          top: theme.spacing(0.25),
          right: theme.spacing(0.75),
          transition: '300ms all',
          '& .MuiButton-endIcon': {
            width: theme.spacing(0.75),
            height: theme.spacing(0.75),
            fill: theme.palette.typographyText.textLight,
            margin: theme.spacing(0),
            transition: '300ms all',
          },
          '&:hover': {
            color: theme.palette.typographyText.textActive,
            '& .MuiButton-endIcon': {
              fill: theme.palette.typographyText.textActive,
            },
          },
          '&:active': {
            transform: 'scale(0.95)',
          },
        },
      },
    },
    '& .MuiCardContent-root': {
      cursor: 'pointer',
      padding: theme.spacing(0, 1.5),
      '& .opponents-box': {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: theme.spacing(1.25),
        '& .vs-text': {
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(1.25),
          fontWeight: '700',
          lineHeight: theme.spacing(1.625),
          letterSpacing: theme.spacing(0.063),
          textTransform: 'uppercase',
          textAlign: 'center',
          fontStyle: 'italic',
        },
        '& .team-box': {
          width: '100%',
          maxWidth: theme.spacing(7),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: theme.spacing(0.75),
          overflow: 'hidden',
          '& .team-logo-box': {
            width: theme.spacing(3.5),
            height: theme.spacing(3.5),
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },
          '& .team-name': {
            width: '100%',
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.875),
            lineHeight: theme.spacing(1),
            textAlign: 'center',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
          },
        },
      },
    },
    '& .MuiCardActions-root': {
      display: 'flex',
      justifyContent: 'center',
      gap: theme.spacing(0.5),
      padding: theme.spacing(0.75, 1.5, 1),
      '& .MuiButtonBase-root': {
        backgroundColor: theme.palette.solidColor.solidColor_03,
        border: `1px solid ${ theme.palette.border.transparent }`,
        borderRadius: theme.spacing(0.5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: theme.spacing(0.25),
        flex: '1',
        padding: theme.spacing(0.375, 0.5),
        margin: theme.spacing(0),
        transition: '300ms all',
        '& .MuiTypography-subtitle1': {
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(0.75),
          fontWeight: '700',
          lineHeight: theme.spacing(0.875),
          letterSpacing: theme.spacing(0.063),
          textTransform: 'uppercase',
          textAlign: 'center',
          transition: '300ms all',
        },
        '& .MuiTypography-subtitle2': {
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.text_01,
          fontSize: theme.spacing(0.875),
          lineHeight: theme.spacing(1),
          letterSpacing: theme.spacing(0.063),
          textAlign: 'center',
          transition: '300ms all',
        },
        '&:hover': {
          border: `1px solid ${ theme.palette.button.borderMain }`,
        },
        '&:active': {
          transform: 'scale(0.95)',
        },
        '&.selected, &.active': {
          backgroundColor: theme.palette.button.main,
          border: `1px solid ${ theme.palette.button.borderMain }`,
          '& .MuiTypography-subtitle2': {
            color: theme.palette.typographyText.textMain,
          },
        },
        '&.all-market-btn': {
          gap: theme.spacing(0.25),
          padding: theme.spacing(1, 0.5),
          margin: theme.spacing(0),
          // height: theme.spacing(5),
        },
        '&.locked-market-btn': {
          gap: theme.spacing(0.25),
          margin: theme.spacing(0),
        },
        '&.dash-outcome-btn': {
          padding: theme.spacing(1, 0, 1, 0),
        },
        '& svg': {
          color: theme.palette.lightShade.main,
          fill: theme.palette.lightShade.main,
          width: theme.spacing(1.5),
          height: theme.spacing(1.5),
          margin: theme.spacing(0.313),
          transform: 'scale(0.9)',
        },
        '&.animation-green': {
          '&.MuiButton-root': {
            width: '100%',
            position: 'relative',
            '&::before': {
              content: "''",
              right: '-3px',
              top: '0',
              width: '0',
              height: '0',
              position: 'absolute',
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '6px solid green',
              transform: 'rotate(-135deg)',
              animation: 'blink 800ms 6',
              opacity: 0,
              // inset: 0,
            },
          },
        },
        '&.animation-red': {
          '&.MuiButton-root': {
            width: '100%',
            position: 'relative',
            '&::after': {
              content: "''",
              right: '-3px',
              bottom: '0',
              width: '0',
              height: '0',
              position: 'absolute',
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: `6px solid red`,
              transform: 'rotate(-50deg)',
              animation: 'blink 800ms 6',
              opacity: 0,
              // inset: 0,
            },
          },
        },
        '@keyframes blink': {
          '0%': {
            opacity: 0,
          },
          '49%': {
            opacity: 0,
          },
          '99%': {
            opacity: 1,
          },
          '100%': {
            opacity: 0,
          },
        },
      },
    },
    '&:hover': {
      '& .MuiCardContent-root': {},
    },
  },
}));

export default SportsbookCardWrapper;
