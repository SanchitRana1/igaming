import { Box, styled } from '@mui/material';

const RaceTableWrapper = styled(Box)(({ theme }) => ({
  margin: `${theme.spacing(0)} auto ${theme.spacing(3.75)}`,

  '.races-table-section': {
    width: '100%',
    maxWidth: theme.layoutComponent.containerWidth,
    margin: `${theme.spacing(0)} auto`,

    '.races-table-wrap': {
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
      gap: theme.spacing(2.5),

      '.table-wrapper': {
        width: '100%',

        '.game-cell': {
          alignItems: 'center',
          gap: theme.spacing(1),

          '.img-box': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',

            img: {
              width: theme.spacing(2),
              height: theme.spacing(2),
              objectFit: 'contain',
            },

            svg: {
              width: theme.spacing(2),
              height: theme.spacing(2),
            },
          },
        },
        '.MuiTableContainer-root': {
          '.MuiTable-root': {
            '.MuiTableCell-root': {
              '.ranking-icon-box': {
                width: theme.spacing(2),
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',

                'img, svg': {
                  width: 'auto !important',
                  height: theme.spacing(2),
                },
              },
            },
          },
        },
      },

      '.status-wrap': {
        width: '100%',
        maxWidth: theme.spacing(16.25),
        backgroundColor: theme.palette.oxfordBlue.main,
        borderRadius: theme.spacing(0.5),
        padding: theme.spacing(1),

        '.status-box': {
          '.custom-input-field-box': {
            marginBottom: theme.spacing(0.75),
          },
        },

        '.para-text': {
          color: `rgba(${theme.palette.brightGray.mainOpacity}, 0.75)`,
          fontSize: theme.spacing(0.875),
          fontWeight: 400,
          lineHeight: 1.4,
        },

        '.amount-text': {
          color: theme.palette.white.main,
          fontSize: theme.spacing(0.875),
          fontWeight: 600,
          lineHeight: 1.4,
          marginTop: theme.spacing(0.75),
        },
      },
    },
  },

  [theme.breakpoints.down('lg')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2.5)}`,

    '.races-table-section': {
      '.races-table-wrap': {},
    },
  },

  [theme.breakpoints.down('md')]: {
    margin: `${theme.spacing(0)} auto ${theme.spacing(2)}`,

    '.races-table-section': {
      '.races-table-wrap': {
        flexDirection: 'column-reverse',
        gap: theme.spacing(1.75),

        '.status-wrap': {
          maxWidth: '100%',
        },
      },
    },
  },

  [theme.breakpoints.down('sm')]: {
    '.races-table-section': {
      '.races-table-wrap': {},
    },
  },
}));

export default RaceTableWrapper;
