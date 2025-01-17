import { TableContainer, styled } from '@mui/material';

const CustomTableWrapper = styled(TableContainer)(({ theme }) => ({
  backgroundColor: theme.palette.solidColor.dark,
  backgroundImage: 'none',
  borderRadius: theme.spacing(0.438),
  boxShadow: theme.customShadows[ 0 ],
  paddingBottom: theme.spacing(0.625),
  '& .MuiTable-root': {
    minWidth: theme.spacing(40.625),
    '& .MuiTableHead-root': {
      '& .MuiTableRow-root': {
        '& .MuiTableCell-root': {
          border: theme.spacing(0),
          fontFamily: 'IBM Plex Sans',
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(0.75),
          fontWeight: '700',
          lineHeight: theme.spacing(0.938),
          letterSpacing: theme.spacing(0.031),
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          padding: theme.spacing(1.25, 1.5),
        },
        '& .MuiTypography-root': {
          fontFamily: 'IBM Plex Sans',
          color: theme.palette.typographyText.textLight,
          fontSize: theme.spacing(0.75),
          fontWeight: '700',
          lineHeight: theme.spacing(0.938),
          letterSpacing: theme.spacing(0.031),
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        },
        '&.primary-head-row': {
          '& .MuiTableCell-root': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.875),
            fontWeight: '700',
            lineHeight: theme.spacing(1),
            textTransform: 'capitalize',
            padding: theme.spacing(0.625, 1.5),
          },
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Bold',
            color: theme.palette.typographyText.textMain,
            fontSize: theme.spacing(0.875),
            fontWeight: '700',
            lineHeight: theme.spacing(1),
            textTransform: 'capitalize',
          },
        },
        '&.secondary-head-row': {
          backgroundColor: theme.palette.solidColor.solidColor_03,
          border: `1px solid ${ theme.palette.border.border_08 }`,
          borderLeft: theme.spacing(0),
          borderRight: theme.spacing(0),
          '& .MuiTableCell-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.75),
            fontWeight: '400',
            lineHeight: theme.spacing(0.875),
            textTransform: 'capitalize',
            padding: theme.spacing(0.5, 1.5),
          },
          '& .MuiTypography-root': {
            fontFamily: 'Aeonik-Regular',
            color: theme.palette.typographyText.textLight,
            fontSize: theme.spacing(0.75),
            fontWeight: '400',
            lineHeight: theme.spacing(0.875),
            textTransform: 'capitalize',
          },
        },
      },
    },
    '& .MuiTableBody-root': {
      '& .MuiTableRow-root': {
        borderBottom: `1px solid ${ theme.palette.border.main }`,
        '& .MuiTableCell-root': {
          borderBottom: theme.spacing(0),
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(1),
          fontWeight: '500',
          lineHeight: theme.spacing(1.05),
          padding: theme.spacing(1.063, 1.5),
        },
        '& .MuiTypography-root': {
          fontFamily: 'Aeonik-Regular',
          color: theme.palette.typographyText.textMain,
          fontSize: theme.spacing(1),
          fontWeight: '500',
          lineHeight: theme.spacing(1.05),
          whiteSpace: 'nowrap',
          '&.MuiTypography-h1, &.MuiTypography-h2, &.MuiTypography-h3, &.MuiTypography-h4, &.MuiTypography-h5, &.MuiTypography-h6':
            {
              fontFamily: 'Aeonik-Bold',
              fontWeight: '700',
            },
          '&.small-text': {
            fontSize: theme.spacing(0.875),
            lineHeight: theme.spacing(1),
          },
          '&.extra-small-text': {
            fontSize: theme.spacing(0.75),
            lineHeight: theme.spacing(0.875),
          },
          '&.text-grey': {
            color: theme.palette.typographyText.textLight,
          },
          '&.text-green': {
            color: theme.palette.success.main,
          },
          '&.text-turquoise': {
            color: theme.palette.typographyText.text_03,
          },
          '&.MuiTypography-button': {
            color: theme.palette.typographyText.textActive,
            textTransform: 'none',
            textAlign: 'center',
            cursor: 'pointer',
            margin: theme.spacing(0.25),
            transition: '300ms all',
            '&:hover': {
              color: theme.palette.typographyText.textMain,
            },
          },
        },
        '& .game-cell': {
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.875),
          '& .img-box': {
            width: theme.spacing(1.25),
            minWidth: theme.spacing(1.25),
            height: theme.spacing(1.25),
            borderRadius: theme.spacing(0.188),
            overflow: 'hidden',
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },
        },
        '& .code-cell': {
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.875),
          '& .img-box': {
            width: theme.spacing(1.25),
            minWidth: theme.spacing(1.25),
            height: theme.spacing(1.25),
            borderRadius: theme.spacing(0.188),
            overflow: 'hidden',
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
            '& svg': {
              width: theme.spacing(1.25),
              height: theme.spacing(1.25),
              fill: theme.palette.typographyText.textMain,
            },
          },
          '& .MuiIconButton-root': {
            padding: '0',
            '& svg': {
              fill: theme.palette.typographyText.textMain,
              width: theme.spacing(1.25),
              height: theme.spacing(1.25),
            },
          },
        },
        '& .reward-img-box': {
          width: theme.spacing(1.5),
          minWidth: theme.spacing(1.5),
          height: theme.spacing(1.5),
          borderRadius: theme.spacing(0.188),
          overflow: 'hidden',
          marginLeft: 'auto',
          '& img': {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
          },
        },
        '& .earns-box': {
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'baseline',
          gap: theme.spacing(0.5),
          '& svg': {
            width: theme.spacing(1),
            height: theme.spacing(1),
            fill: theme.palette.warning.main,
          },
        },
        '& .level-cell': {
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.875),
          '& .img-box': {
            width: theme.spacing(1.75),
            minWidth: theme.spacing(1.75),
            height: theme.spacing(1.75),
            borderRadius: theme.spacing(0.188),
            overflow: 'hidden',
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },
        },
        '& .rank-cell': {
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing(0.875),
          '& .img-box': {
            width: theme.spacing(1.75),
            minWidth: theme.spacing(1.75),
            height: theme.spacing(1.75),
            borderRadius: theme.spacing(0.188),
            overflow: 'hidden',
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },
        },
        '& .sport-cell': {
          display: 'flex',
          alignItems: 'flex-start',
          gap: theme.spacing(0.5),
          '& .img-box': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            overflow: 'hidden',
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
            '& svg': {
              width: theme.spacing(1),
              height: theme.spacing(1),
              fill: theme.palette.typographyText.textMain,
            },
          },
        },
        '& .currency-cell': {
          display: 'flex',
          alignItems: 'flex-start',
          gap: theme.spacing(0.5),
          '& .img-box': {
            width: theme.spacing(1),
            minWidth: theme.spacing(1),
            height: theme.spacing(1),
            overflow: 'hidden',
            '& img': {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            },
          },
        },
        '& .text-wrap': {
          display: 'flex',
          flexDirection: 'column',
          gap: theme.spacing(0.625),
          '& .text-box': {
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing(0.313),
          },
        },
        '& .result-cell': {
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: theme.spacing(0.5),
        },
      },
    },
  },
  [ theme.breakpoints.down('sm') ]: {
    '& .MuiTable-root': {
      '& .MuiTableHead-root': {
        '& .MuiTableRow-root': {
          '& .MuiTableCell-root': {
            padding: theme.spacing(0.75, 1),
          },
        },
      },
      '& .MuiTableBody-root': {
        '& .MuiTableRow-root': {
          '& .MuiTableCell-root': {
            padding: theme.spacing(0.75, 1),
          },
        },
      },
    },
  },
}));

export default CustomTableWrapper;
