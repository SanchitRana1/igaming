import { Box, styled } from '@mui/material';

const FooterWrapper = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4, 0),
  paddingLeft: theme.spacing(4.625),
  transition: '100ms all',
  '&.side-navbar-expand': {
    paddingLeft: theme.spacing(13.75),
    transition: '100ms all',
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(1),
  },
  '& .footer-inner-box': {
    padding: theme.spacing(0, 1.75),
    '& .social-link-box': {
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing(1.25),
      marginBottom: theme.spacing(1.5),
      '& .link-item': {
        width: theme.spacing(1.25),
        height: theme.spacing(1.25),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transition: '300ms all',
        '&.brand-logo': {
          width: theme.spacing(4.25),
          height: 'auto',
        },
        '& svg': {
          fill: theme.palette.typographyText.textMain,
          transition: '300ms all',
        },
        '&:hover': {
          '& svg': {
            fill: theme.palette.typographyText.textActive,
          },
        },
      },
    },
    '& .footer-pera-text, & p': {
      fontFamily: 'Aeonik-Regular',
      color: theme.palette.typographyText.textLight,
      fontSize: theme.spacing(0.75),
      fontWeight: '500',
      lineHeight: theme.spacing(1.125),
      textAlign: 'justify',
    },
    '& .copyright-text, & p': {
      fontFamily: 'Aeonik-Regular',
      color: theme.palette.typographyText.textLight,
      fontSize: theme.spacing(0.75),
      fontWeight: '500',
      lineHeight: theme.spacing(1.125),
      margin: theme.spacing(0.75, 0),
    },
    '& .footer-link-wrap': {
      '& .heading-text': {
        fontFamily: 'Aeonik-Bold',
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(1),
        lineHeight: theme.spacing(1.5),
        textTransform: 'uppercase',
        marginBottom: theme.spacing(0.75),
      },
      '& .footer-link-box': {
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing(0.625),
        '& .link-item': {
          width: 'fit-content',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: theme.spacing(0.5),
          textDecoration: 'none',
          transition: '300ms all',
          '& .MuiSvgIcon-root': {
            width: theme.spacing(1),
            height: theme.spacing(1),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            '& svg': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
              fill: theme.palette.typographyText.textMain,
              transition: '300ms all',
            },
          },
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.75),
            lineHeight: theme.spacing(1.125),
            transition: '300ms all',
          },
          '&:hover': {
            '& .MuiSvgIcon-root': {
              '& svg': {
                fill: theme.palette.typographyText.textActive,
              },
            },
            '& .MuiTypography-root': {
              color: theme.palette.typographyText.textActive,
            },
          },
        },
      },
      // '& .footer-link-box': {
      //   display: 'grid',
      //   gridTemplateColumns: 'repeat(3, 1fr)',
      //   gap: theme.spacing(0.625),
      //   '& .link-item': {
      //     fontFamily: 'Aeonik-Regular',
      //     color: theme.palette.typographyText.textMain,
      //     fontSize: theme.spacing(0.75),
      //     fontWeight: '500',
      //     lineHeight: theme.spacing(1.125),
      //     textDecoration: 'none',
      //     transition: '300ms all',
      //     '&:hover': {
      //       color: theme.palette.typographyText.textActive,
      //     },
      //   },
      // },
    },
  },
  '& .footer-content-row': {
    '& .about-column': {
      maxWidth: '41.666667%',
      flexGrow: '0',
      flexBasis: '41.666667%',
    },
    '& .links-column': {
      maxWidth: '50%',
      flexGrow: '0',
      flexBasis: '50%',
    },
  },
  [ theme.breakpoints.down('ml') ]: {
    paddingLeft: theme.spacing(0),
    '&.side-navbar-expand': {
      paddingLeft: theme.spacing(0),
    },
    '& .footer-content-row': {
      flexDirection: 'column-reverse',
      '& .about-column': {
        maxWidth: '100%',
        flexGrow: '0',
        flexBasis: '100%',
      },
      '& .links-column': {
        maxWidth: '100%',
        flexGrow: '0',
        flexBasis: '100%',
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .footer-inner-box': {
      padding: theme.spacing(0, 1),
    },
  },
}));

export default FooterWrapper;
