/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import { Box, styled } from '@mui/material';

const AffiliateWrapper = styled(Box)(({ theme }) => ({
  '& .affiliate-wrap': {
    minHeight: '80dvh',
    background: 'url("/assets/images/stock-images/affiliate-bg.png")',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '100%',
    backgroundPosition: 'center top',
    marginBottom: theme.spacing(3.5),
    '& .affiliate-container': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: theme.spacing(2),
      padding: theme.spacing(3.125, 2.25, 0),
      marginBottom: theme.spacing(3.438),
      '& .refer-code-wrap': {
        width: '100%',
        maxWidth: theme.spacing(37.5),
        '& .text-box': {
          marginBottom: theme.spacing(2),
          '& .subtitle-text': {
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.938),
            fontWeight: '400',
            lineHeight: 'normal',
            letterSpacing: theme.spacing(0.031),
            textTransform: 'capitalize',
            marginBottom: theme.spacing(1),
          },
          '& .title-text': {
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(4),
            fontWeight: '700',
            lineHeight: theme.spacing(4.5),
            letterSpacing: theme.spacing(0.064),
            textTransform: 'capitalize',
          },
        },
        '& .form-grp-wrap': {
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: theme.spacing(0, 1),
          '& .MuiFormControl-root': {
            width: '100%',
            '& .MuiInputBase-root': {
              backgroundColor: theme.palette.formInput.transparent,
              borderRadius: theme.spacing(0.25, 0, 0, 0.25),
              transform: 'skewX(-24deg)',
              '& .MuiInputBase-input': {
                height: theme.spacing(1.625),
                fontSize: theme.spacing(0.875),
                fontWeight: '700',
                lineHeight: theme.spacing(1.625),
                letterSpacing: theme.spacing(0.063),
                padding: theme.spacing(0.75, 1),
                transform: 'skewX(24deg)',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: theme.palette.formInput.borderDark,
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: theme.palette.formInput.borderLight,
              },
            },
          },
          '& .MuiButtonBase-root': {
            width: theme.spacing(9),
            height: theme.spacing(3.125),
            backgroundColor: theme.palette.button.transparent,
            borderColor: theme.palette.formInput.borderDark,
            borderRadius: theme.spacing(0, 0.25, 0.25, 0),
            color: theme.palette.button.contrastTextActive,
            fontSize: theme.spacing(1.25),
            fontWeight: '700',
            lineHeight: theme.spacing(1.625),
            letterSpacing: theme.spacing(0.063),
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            padding: theme.spacing(1),
            '&:hover': {
              backgroundColor: theme.palette.button.active,
              borderColor: theme.palette.button.borderActive,
              color: theme.palette.button.contrastTextActive,
              '& svg': {
                fill: theme.palette.button.contrastTextActive,
              },
            },
            '&:active': {
              transform: 'scale(0.95)',
            },
          },
        },
      },
      '& .claim-wrap': {
        width: '100%',
        maxWidth: theme.spacing(23.625),
        '& .claim-box': {
          backgroundColor: theme.palette.solidColor.dark,
          border: `3px solid ${theme.palette.border.main}`,
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(1),
          padding: theme.spacing(2, 2.5),
          '& .text-box': {
            '& .title-text': {
              fontFamily: 'Aeonik-Light',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.875),
              fontWeight: '600',
              lineHeight: theme.spacing(1),
              letterSpacing: theme.spacing(0.063),
              marginBottom: theme.spacing(0.25),
            },
            '& .text': {
              fontFamily: 'Aeonik-Light',
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(3),
              lineHeight: theme.spacing(3.375),
              letterSpacing: theme.spacing(0.125),
            },
          },
          '& .MuiButtonBase-root': {
            fontWeight: '700',
            textTransform: 'uppercase',
          },
        },
      },
    },
    '& .MuiTabs-root': {
      minHeight: 'unset',
      marginBottom: theme.spacing(2),
      '& .MuiTabScrollButton-root': {
        backgroundColor: theme.palette.button.dark,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.button.contrastTextActive,
        '&.MuiTabScrollButton-horizontal': {
          width: theme.spacing(1.25),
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
      '& .MuiTabs-scroller': {
        borderBottom: `1px solid ${theme.palette.border.border_03}`,
      },
      '& .MuiTab-root': {
        minWidth: 'unset',
        minHeight: 'unset',
        fontFamily: 'Aeonik-Bold',
        color: theme.palette.typographyText.text_02,
        fontSize: theme.spacing(0.875),
        lineHeight: theme.spacing(1),
        letterSpacing: theme.spacing(0.063),
        textTransform: 'capitalize',
        padding: theme.spacing(1.25, 2),
        '&.Mui-selected': {
          color: theme.palette.typographyText.textMain,
        },
      },
      '& .MuiTabs-indicator': {
        height: '1px',
        backgroundColor: theme.palette.solidColor.white,
      },
    },
  },
  [theme.breakpoints.down('lg')]: {
    '& .affiliate-wrap': {
      '& .affiliate-container': {
        padding: theme.spacing(1.5, 1, 0),
      },
    },
  },
  [theme.breakpoints.down('xm')]: {
    '& .affiliate-wrap': {
      '& .affiliate-container': {
        flexDirection: 'column',
      },
    },
  },
  [theme.breakpoints.down('md')]: {
    '& .affiliate-wrap': {
      '& .affiliate-container': {
        marginBottom: theme.spacing(2.5),
        '& .refer-code-wrap': {
          '& .text-box': {
            marginBottom: theme.spacing(1.5),
            '& .subtitle-text': {
              marginBottom: theme.spacing(0.5),
            },
            '& .title-text': {
              fontSize: theme.spacing(2),
              lineHeight: theme.spacing(2.5),
            },
          },
        },
      },
    },
  },
  [theme.breakpoints.down('sm')]: {
    '& .affiliate-wrap': {
      '& .affiliate-container': {
        marginBottom: theme.spacing(1.5),
      },
    },
  },
}));

export default AffiliateWrapper;
