import { Box, styled } from '@mui/material';

const RacesWrapper = styled(Box)(({ theme }) => ({
  '& .races-wrap': {
    minHeight: '100dvh',
    background: 'url("/assets/images/stock-images/races-bg.png")',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '100%',
    backgroundPosition: 'center top',
    marginBottom: theme.spacing(3.5),
    '& .races-container': {
      width: '100%',
      maxWidth: theme.spacing(58.5),
      paddingTop: theme.spacing(7.5),
      marginLeft: 'auto',
      marginRight: 'auto',
      '& .races-text-box': {
        width: '100%',
        maxWidth: theme.spacing(49.375),
        padding: theme.spacing(0, 1),
        marginLeft: 'auto',
        marginRight: 'auto',
        marginBottom: theme.spacing(2.5),
        '& .subheading-text': {
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(1),
          fontWeight: '700',
          lineHeight: theme.spacing(1.125),
          textAlign: 'center',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: theme.spacing(0.313),
          marginBottom: theme.spacing(0.5),
          '& .icon-box': {
            width: theme.spacing(1.5),
            height: theme.spacing(1.5),
            '& svg': {
              width: theme.spacing(1.5),
              height: theme.spacing(1.5),
            },
          },
        },
        '& .heading-text': {
          fontFamily: 'Aeonik-Bold',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(3),
          fontWeight: '700',
          lineHeight: theme.spacing(3.375),
          textAlign: 'center',
          marginBottom: theme.spacing(1.25),
        },
        '& .pera-text': {
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(1),
          fontWeight: '400',
          lineHeight: theme.spacing(1.25),
          textAlign: 'center',
        },
      },
      '& .races-progress-wrap': {
        width: '100%',
        maxWidth: theme.spacing(51),
        padding: theme.spacing(0, 2),
        marginLeft: 'auto',
        marginRight: 'auto',
        marginBottom: theme.spacing(1.625),
        '& .races-progress-box': {
          paddingTop: theme.spacing(1.125),
          position: 'relative',
          '& .MuiLinearProgress-root': {
            height: theme.spacing(2),
            background: theme.palette.gradientColor.racesProgress,
            border: `1px solid ${ theme.palette.border.border_09 }`,
            position: 'relative',
            transform: 'skewX(-24deg)',
            '& .MuiLinearProgress-bar': {
              backgroundColor: theme.palette.solidColor.main,
              border: `1px solid ${ theme.palette.border.border_10 }`,
            },
          },
          '& .progress-value-text': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textActive,
            fontSize: theme.spacing(0.75),
            fontWeight: '400',
            lineHeight: theme.spacing(0.875),
            whiteSpace: 'nowrap',
            textShadow: theme.textShadows[ 2 ],
            position: 'absolute',
            top: theme.spacing(0),
            transition: '560ms all',
          },
          '& .text-box': {
            display: 'flex',
            justifyContent: 'space-between',
            gap: theme.spacing(1),
            marginTop: theme.spacing(0.25),
            '& .progress-text': {
              fontFamily: 'Aeonik-Regular',
              color: theme.palette.typographyText.textLight,
              fontSize: theme.spacing(0.75),
              fontWeight: '400',
              lineHeight: theme.spacing(0.875),
            },
          },
        },
      },
      '& .table-text-box': {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing(1.625),
        '& .text-box': {
          flexGrow: '1',
          overflow: 'hidden',
          padding: theme.spacing(0.625),
          '& .title-text': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.75),
            fontWeight: '700',
            lineHeight: theme.spacing(0.875),
            letterSpacing: theme.spacing(0.063),
            textAlign: 'center',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
            marginBottom: theme.spacing(0.25),
          },
          '& .text': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(2.25),
            fontWeight: '700',
            lineHeight: theme.spacing(2.5),
            letterSpacing: theme.spacing(0.125),
            textAlign: 'center',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
          },
        },
        '& .MuiDivider-root': {
          height: theme.spacing(0.75),
          borderColor: theme.palette.border.border_09,
        },
      },
      '& .races-table-wrap': {
        '& .MuiTableContainer-root': {
          backgroundColor: theme.palette.solidColor.transparent,
          '& .MuiTable-root': {
            '& .MuiTableHead-root': {
              '& .MuiTableRow-root': {
                '& .MuiTableCell-root': {
                  borderBottom: `1px solid ${ theme.palette.border.main }`,
                  padding: theme.spacing(0.625, 1.5),
                  '&:nth-child(2)': {
                    width: '100%',
                  },
                },
              },
            },
            '& .MuiTableBody-root': {
              '& .MuiTableRow-root': {
                '& .MuiTableCell-root': {
                  borderBottom: `1px solid ${ theme.palette.border.main }`,
                  padding: theme.spacing(0.625, 1.5),
                  '& .MuiTypography-root': {
                    fontSize: `${ theme.spacing(0.875) }`,
                    fontWeight: '400',
                    lineHeight: `${ theme.spacing(1.125) }`,
                  },
                },
                '&.large-row': {
                  backgroundColor: theme.palette.solidColor.solidColor_03,
                  '& .MuiTableCell-root': {
                    padding: theme.spacing(1.25, 1.5),
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('lg') ]: {
    '& .races-wrap': {
      '& .races-container': {
        paddingTop: theme.spacing(5.5),
      },
    },
  },
  [ theme.breakpoints.down('xm') ]: {
    '& .races-wrap': {
      '& .races-container': {
        paddingTop: theme.spacing(3.5),
      },
    },
  },
  [ theme.breakpoints.down('md') ]: {
    '& .races-wrap': {
      '& .races-container': {
        paddingTop: theme.spacing(2.5),
        '& .races-text-box': {
          '& .heading-text': {
            fontSize: theme.spacing(2.5),
            fontWeight: '700',
            lineHeight: theme.spacing(2.75),
          },
        },
        '& .table-text-box': {
          '& .text-box': {
            '& .text': {
              fontSize: theme.spacing(1.75),
              lineHeight: theme.spacing(2),
            },
          },
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .races-wrap': {
      '& .races-container': {
        paddingTop: theme.spacing(1.5),
        '& .table-text-box': {
          flexDirection: 'column',
          '& .text-box': {
            '& .text': {
              fontSize: theme.spacing(1.75),
              lineHeight: theme.spacing(2),
            },
          },
          '& .MuiDivider-root': {
            width: theme.spacing(0.75),
            height: '1px',
            borderTopWidth: 'thin',
            borderRightWidth: theme.spacing(0),
            borderColor: theme.palette.border.border_09,
            margin: theme.spacing(0),
          },
        },
      },
    },
  },
}));

export default RacesWrapper;
