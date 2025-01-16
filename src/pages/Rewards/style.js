/* eslint-disable template-curly-spacing */
/* eslint-disable computed-property-spacing */
import { Box, styled } from '@mui/material';

const RewardsWrapper = styled(Box)(({ theme }) => ({
  '& .rewards-wrap': {
    marginBottom: theme.spacing(3.5),
    '& .MuiTabs-root': {
      minHeight: 'unset',
      marginBottom: theme.spacing(1),
      '& .MuiTabScrollButton-root': {
        backgroundColor: theme.palette.button.dark,
        borderRadius: theme.spacing(0.25),
        color: theme.palette.button.contrastTextActive,
        '&.MuiTabScrollButton-horizontal': {
          width: theme.spacing(1.25),
          height: theme.spacing(2.25),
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
        gap: theme.spacing(0.5),
        padding: theme.spacing(0, 0.5),
      },
      '& .MuiTab-root': {
        minHeight: 'unset',
        backgroundColor: theme.palette.solidColor.transparent,
        borderRadius: theme.spacing(0.125),
        padding: theme.spacing(0.5, 1),
        transform: 'skewX(-24deg)',
        '&.copper-reward': {
          background: theme.palette.gradientColor.copperReward,
        },
        '&.bronze-reward': {
          background: theme.palette.gradientColor.bronzeReward,
        },
        '&.silver-reward': {
          background: theme.palette.gradientColor.silverReward,
        },
        '&.gold-reward': {
          background: theme.palette.gradientColor.goldReward,
        },
        '&.platinum-reward': {
          background: theme.palette.gradientColor.platinumReward,
        },
        '&.jade-reward': {
          background: theme.palette.gradientColor.jadeReward,
        },
        '&.diamond-reward': {
          background: theme.palette.gradientColor.diamondReward,
        },
        '&.aether-reward': {
          background: theme.palette.gradientColor.aetherReward,
        },
        '&.void-reward': {
          background: theme.palette.gradientColor.voidReward,
        },
        '&.chairman-reward': {
          background: theme.palette.gradientColor.chairmanReward,
        },
        '& .MuiTypography-h6': {
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(1.25),
          fontWeight: '700',
          fontStyle: 'italic',
          lineHeight: theme.spacing(1.25),
          letterSpacing: theme.spacing(0.063),
          textTransform: 'uppercase',
          transform: 'skewX(24deg)',
        },
        '& .img-box': {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
          marginRight: theme.spacing(0.625),
          transform: 'skewX(24deg)',
          '& img': {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            objectPosition: 'center',
          },
        },
        '& svg': {
          width: theme.spacing(1.25),
          height: theme.spacing(1.25),
          fill: theme.palette.typographyText.textMain,
          marginBottom: theme.spacing(0.375),
        },
        '&.Mui-selected': {
          // backgroundColor: theme.palette.solidColor.transparent,
          // background: 'none',
          color: theme.palette.typographyText.textActive,
          '& svg': {
            fill: theme.palette.typographyText.textActive,
          },
        },
      },
      '& .MuiTabs-indicator': {
        display: 'none',
      },
    },
    '& .rewards-grid-wrap': {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: theme.spacing(1),
    },
    '& .MuiCard-root.rank-card': {
      background: theme.palette.gradientColor.sportsbookCard,
      border: `1px solid ${theme.palette.border.light}`,
      borderRadius: theme.spacing(0.5),
      boxShadow: theme.customShadows[0],
      transition: '300ms all',
      '& .MuiCardContent-root': {
        height: theme.spacing(14.25),
        padding: theme.spacing(1, 0.625, 0.625),
        '& .heading-text-box': {
          display: 'flex',
          justifyContent: 'space-between',
          gap: theme.spacing(1),
          marginBottom: theme.spacing(0.625),
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.75),
            fontWeight: '500',
            lineHeight: theme.spacing(0.875),
            textTransform: 'capitalize',
            textAlign: 'center',
            flex: '1',
            '&.MuiTypography-subtitle1': {
              color: theme.palette.typographyText.textLight,
            },
          },
        },
        '& .rank-box': {
          background: theme.palette.gradientColor.rankBg,
          borderRadius: theme.spacing(0.5),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: theme.spacing(0.75),
          marginBottom: theme.spacing(0.625),
          '& .rank-img-box': {
            width: theme.spacing(6.438),
            height: theme.spacing(6.438),
            backgroundColor: theme.palette.solidColor.transparent,
            overflow: 'hidden',
            '& img': {
              width: '100%',
              maxWidth: '100%',
              height: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
            },
          },
        },
        '& .rank-progress-box': {
          '& .text-box': {
            display: 'flex',
            justifyContent: 'space-between',
            gap: theme.spacing(1),
            '& .MuiTypography-root': {
              fontFamily: 'Aeonik-Regular',
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(0.75),
              fontWeight: '500',
              lineHeight: theme.spacing(0.875),
              textTransform: 'capitalize',
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing(0.25),
              '& svg': {
                width: theme.spacing(0.875),
                height: theme.spacing(0.875),
                fill: theme.palette.typographyText.textMain,
              },
            },
          },
          '& .MuiLinearProgress-root': {
            height: theme.spacing(0.313),
            backgroundColor: theme.palette.solidColor.solidColor_09,
            borderRadius: theme.spacing(0.188),
            margin: theme.spacing(0.25, 0),
            '& .MuiLinearProgress-bar': {
              backgroundColor: theme.palette.solidColor.solidColor_10,
              borderRadius: theme.spacing(0.188),
            },
          },
          '& .MuiTypography-subtitle2': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.75),
            fontWeight: '500',
            lineHeight: theme.spacing(0.875),
          },
        },
      },
    },
    '& .MuiCard-root.total-rewards-card': {
      background: theme.palette.gradientColor.sportsbookCard,
      border: `1px solid ${theme.palette.border.light}`,
      borderRadius: theme.spacing(0.5),
      boxShadow: theme.customShadows[0],
      transition: '300ms all',
      '& .MuiCardContent-root': {
        height: theme.spacing(14.25),
        padding: theme.spacing(1, 0.625, 0.625),
        '& .heading-text-box': {
          display: 'flex',
          justifyContent: 'space-between',
          gap: theme.spacing(1),
          marginBottom: theme.spacing(0.625),
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.75),
            fontWeight: '500',
            lineHeight: theme.spacing(0.875),
            textTransform: 'capitalize',
            textAlign: 'center',
            flex: '1',
          },
        },
        '& .text-grid': {
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: theme.spacing(0.625),
          '& .text-box': {
            overflow: 'hidden',
            padding: theme.spacing(0.625, 0.625, 1.375),
            '& .title-text': {
              fontFamily: 'Aeonik-Light',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.75),
              fontWeight: '600',
              lineHeight: theme.spacing(0.875),
              letterSpacing: theme.spacing(0.063),
              textAlign: 'center',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              overflow: 'hidden',
              marginBottom: theme.spacing(0.625),
            },
            '& .text': {
              fontFamily: 'Aeonik-Light',
              color: theme.palette.typographyText.textMain,
              fontSize: theme.spacing(1.5),
              fontWeight: '700',
              lineHeight: theme.spacing(1.75),
              letterSpacing: theme.spacing(0.125),
              textAlign: 'center',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',
              overflow: 'hidden',
            },
          },
        },
      },
    },
    '& .MuiCard-root.bonus-card': {
      backgroundColor: theme.palette.solidColor.transparent,
      backgroundImage: 'none',
      boxShadow: theme.customShadows[0],
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(0.813),
      '& .MuiCardContent-root': {
        height: theme.spacing(4.25),
        background: theme.palette.gradientColor.sportsbookCard,
        border: `1px solid ${theme.palette.border.light}`,
        borderRadius: theme.spacing(0.5),
        boxShadow: theme.customShadows[0],
        padding: theme.spacing(0.625),
        transition: '300ms all',
        '& .bonus-progress-box': {
          '& .text-box': {
            display: 'flex',
            justifyContent: 'space-between',
            gap: theme.spacing(1),
            '& .MuiTypography-root': {
              fontFamily: 'Aeonik-Regular',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.75),
              fontWeight: '500',
              lineHeight: theme.spacing(0.875),
              textTransform: 'capitalize',
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing(0.25),
              '& svg': {
                width: theme.spacing(0.875),
                height: theme.spacing(0.875),
                fill: theme.palette.typographyText.textLight,
              },
              '&.MuiTypography-body1': {
                color: theme.palette.typographyText.textMain,
                fontSize: theme.spacing(0.625),
                lineHeight: theme.spacing(0.75),
              },
              '&.MuiTypography-button': {
                fontFamily: 'Aeonik-Light',
                color: theme.palette.typographyText.text_03,
                fontSize: theme.spacing(0.75),
                lineHeight: theme.spacing(0.784),
                letterSpacing: theme.spacing(0.063),
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: '300ms all',
                '& svg': {
                  width: theme.spacing(0.875),
                  height: theme.spacing(0.875),
                  fill: theme.palette.typographyText.text_02,
                  transition: '300ms all',
                },
                '&:hover': {
                  color: theme.palette.typographyText.textActive,
                  '& svg': {
                    fill: theme.palette.typographyText.textActive,
                  },
                },
              },
              '&.unlocked-level-text': {
                color: theme.palette.typographyText.textLight,
                fontSize: theme.spacing(0.75),
                fontWeight: '500',
                lineHeight: theme.spacing(0.875),
                textAlign: 'center',
                margin: `${theme.spacing(0.625)} auto`,
              },
            },
          },
          '& .MuiLinearProgress-root': {
            height: theme.spacing(0.313),
            backgroundColor: theme.palette.solidColor.solidColor_09,
            borderRadius: theme.spacing(0.188),
            margin: theme.spacing(0.625, 0, 0.25),
            '& .MuiLinearProgress-bar': {
              backgroundColor: theme.palette.solidColor.solidColor_11,
              borderRadius: theme.spacing(0.188),
            },
          },
          '& .text-btn': {
            fontFamily: 'Aeonik-Light',
            color: theme.palette.typographyText.text_01,
            fontSize: theme.spacing(0.75),
            lineHeight: theme.spacing(0.784),
            letterSpacing: theme.spacing(0.063),
            textTransform: 'capitalize',
            cursor: 'pointer',
            transition: '300ms all',
            '& svg': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
              fill: theme.palette.typographyText.text_02,
              transition: '300ms all',
            },
            '&:hover': {
              color: theme.palette.typographyText.textActive,
              '& svg': {
                fill: theme.palette.typographyText.textActive,
              },
            },
          },
          '& .lock-icon': {
            width: theme.spacing(0.875),
            height: theme.spacing(0.875),
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            '& svg': {
              width: theme.spacing(0.875),
              height: theme.spacing(0.875),
              fill: theme.palette.typographyText.text_02,
              transition: '300ms all',
            },
          },
        },
      },
    },
    '& .MuiCard-root.unclaimed-card': {
      background: `url('/assets/images/stock-images/market-bg.png'), ${theme.palette.gradientColor.sportsbookCard}`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'inherit',
      backgroundPosition: 'center center',
      border: `1px solid ${theme.palette.border.light}`,
      borderRadius: theme.spacing(0.5),
      boxShadow: theme.customShadows[0],
      transition: '300ms all',
      '& .MuiCardContent-root': {
        height: theme.spacing(14.25),
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'column',
        gap: theme.spacing(1),
        padding: theme.spacing(1, 0.625, 0.625),
        '& .heading-text-box': {
          display: 'flex',
          justifyContent: 'space-between',
          gap: theme.spacing(1),
          marginBottom: theme.spacing(0.625),
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.75),
            fontWeight: '500',
            lineHeight: theme.spacing(0.875),
            textTransform: 'capitalize',
            textAlign: 'center',
            flex: '1',
          },
        },
        '& .text-box': {
          '& .text': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(3),
            lineHeight: theme.spacing(3.375),
            letterSpacing: theme.spacing(0.125),
            textAlign: 'center',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
          },
        },
        '& .MuiButtonBase-root': {
          fontWeight: '700',
          textTransform: 'uppercase',
        },
      },
    },
    '& .rewards-table-wrap': {
      background: `url('/assets/images/stock-images/market-bg.png'), ${theme.palette.gradientColor.sportsbookCard}`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
      backgroundAttachment: 'fixed',
      border: `1px solid ${theme.palette.border.light}`,
      borderRadius: theme.spacing(0.5),
      boxShadow: theme.customShadows[0],
      padding: theme.spacing(0.625),
      marginTop: theme.spacing(1),
      transition: '300ms all',
      '& .MuiTableContainer-root': {
        backgroundColor: theme.palette.solidColor.transparent,
      },
    },
  },
  [theme.breakpoints.down('xl')]: {
    '& .rewards-wrap': {
      '& .rewards-grid-wrap': {
        gridTemplateColumns: 'repeat(2, 1fr)',
      },
    },
  },
  [theme.breakpoints.down('md')]: {
    '& .rewards-wrap': {
      '& .rewards-grid-wrap': {
        '& .MuiCard-root.total-rewards-card': {
          '& .MuiCardContent-root': {
            '& .text-grid': {
              '& .text-box': {
                '& .text': {
                  fontSize: theme.spacing(1.125),
                  lineHeight: theme.spacing(1.25),
                },
              },
            },
          },
        },
      },
    },
  },
  [theme.breakpoints.down('sm')]: {
    '& .rewards-wrap': {
      '& .rewards-grid-wrap': {
        gridTemplateColumns: 'repeat(1, 1fr)',
      },
    },
  },
}));

export default RewardsWrapper;
