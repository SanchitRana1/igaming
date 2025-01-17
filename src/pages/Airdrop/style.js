import { Box, styled } from '@mui/material';

const AirdropWrapper = styled(Box)(({ theme }) => ({
  '& .airdrop-wrap': {
    marginBottom: theme.spacing(3.5),
    '& .text-box': {
      '& .title-text': {
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(2),
        fontWeight: '700',
        lineHeight: theme.spacing(2.5),
        marginBottom: theme.spacing(0.625),
      },
      '& .pera-text': {
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(0.875),
        fontWeight: '400',
        lineHeight: theme.spacing(1.125),
      },
    },
    '& .img-box': {
      height: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      '& img': {
        width: '100%',
        maxWidth: '100%',
        height: 'auto',
      },
    },
    '& .table-text-box': {
      '& .title-text': {
        fontFamily: 'Aeonik-Bold',
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(1),
        fontWeight: '700',
        lineHeight: theme.spacing(1.125),
        marginBottom: theme.spacing(0.625),
      },
      '& .pera-text': {
        fontFamily: 'Aeonik-Regular',
        color: theme.palette.typographyText.textMain,
        fontSize: theme.spacing(0.875),
        fontWeight: '400',
        lineHeight: theme.spacing(1.125),
      },
    },
    '& .earns-table-wrap': {
      background: `url('/assets/images/stock-images/market-bg.png'), ${ theme.palette.gradientColor.sportsbookCard }`,
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
      border: `1px solid ${ theme.palette.border.main }`,
      borderRadius: theme.spacing(0.5),
      boxShadow: theme.customShadows[ 0 ],
      padding: theme.spacing(0),
      marginTop: theme.spacing(1),
      transition: '300ms all',
      '& .MuiTableContainer-root': {
        backgroundColor: theme.palette.solidColor.transparent,
        '& .MuiTable-root': {
          minWidth: theme.spacing(26.563),
          borderCollapse: 'unset',
          '& .MuiTableHead-root': {
            '& .MuiTableRow-root': {
              '& .MuiTableCell-root': {
                borderBottom: `1px solid ${ theme.palette.border.main }`,
                padding: theme.spacing(0.625, 1.5),
                '&:first-child': {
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
              '&:last-child': {
                '& .MuiTableCell-root': {
                  border: theme.spacing(0),
                },
              },
            },
          },
        },
      },
    },
    '& .rank-points-table-wrap': {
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
}));

export default AirdropWrapper;
